import Category from "../models/Category.js";
import { clearCache } from "../middleware/cache.js";

function slugify(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function listCategories(req, res, next) {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json({ data: categories });
  } catch (error) {
    next(error);
  }
}

export async function createCategory(req, res, next) {
  try {
    const { name, slug } = req.validated.body;
    const category = await Category.create({ name, slug: slug ? slugify(slug) : slugify(name) });
    clearCache();
    res.status(201).json({ data: category });
  } catch (error) {
    next(error);
  }
}

export async function updateCategory(req, res, next) {
  try {
    const payload = { ...req.validated.body };
    if (payload.slug) payload.slug = slugify(payload.slug);
    const category = await Category.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true });
    if (!category) return res.status(404).json({ message: "Category not found" });
    clearCache();
    res.json({ data: category });
  } catch (error) {
    next(error);
  }
}

export async function deleteCategory(req, res, next) {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    clearCache();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}