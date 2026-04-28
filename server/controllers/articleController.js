import Article from "../models/Article.js";
import Category from "../models/Category.js";
import { uploadImageBuffer } from "../config/cloudinary.js";
import { clearCache } from "../middleware/cache.js";

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parseTags(tags) {
  if (!tags) return [];
  return String(tags)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export async function listArticles(req, res, next) {
  try {
    const page = Math.max(Number(req.query.page ?? 1), 1);
    const limit = Math.min(Math.max(Number(req.query.limit ?? 10), 1), 30);
    const query = { status: "published" };

    if (req.query.category) {
      const category = await Category.findOne({ slug: req.query.category });
      if (category) query.category = category._id;
    }

    if (req.query.search) {
      query.$text = { $search: String(req.query.search) };
    }

    const [items, total] = await Promise.all([
      Article.find(query)
        .populate("category", "name slug")
        .populate("author", "name email role")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Article.countDocuments(query),
    ]);

    res.json({ data: items, meta: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (error) {
    next(error);
  }
}

export async function getArticle(req, res, next) {
  try {
    const article = await Article.findOne({ slug: req.params.slug })
      .populate("category", "name slug")
      .populate("author", "name email role");

    if (!article) return res.status(404).json({ message: "Article not found" });

    res.json({ data: article });
  } catch (error) {
    next(error);
  }
}

export async function createArticle(req, res, next) {
  try {
    const payload = { ...req.validated.body };

    if (req.file) {
      const uploaded = await uploadImageBuffer(req.file.buffer);
      payload.image = uploaded.secure_url;
    }

    if (!payload.image) return res.status(422).json({ message: "Article image is required" });

    const article = await Article.create({
      ...payload,
      slug: payload.slug ? slugify(payload.slug) : slugify(payload.title),
      tags: parseTags(payload.tags),
      author: req.user._id,
    });

    clearCache();
    res.status(201).json({ data: article });
  } catch (error) {
    next(error);
  }
}

export async function updateArticle(req, res, next) {
  try {
    const payload = { ...req.validated.body };

    if (req.file) {
      const uploaded = await uploadImageBuffer(req.file.buffer);
      payload.image = uploaded.secure_url;
    }

    if (payload.slug) payload.slug = slugify(payload.slug);
    if (payload.tags) payload.tags = parseTags(payload.tags);

    const article = await Article.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });
    if (!article) return res.status(404).json({ message: "Article not found" });

    clearCache();
    res.json({ data: article });
  } catch (error) {
    next(error);
  }
}

export async function deleteArticle(req, res, next) {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json({ message: "Article not found" });

    clearCache();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}