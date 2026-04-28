import Article from "../models/Article.js";
import Category from "../models/Category.js";
import Comment from "../models/Comment.js";
import User from "../models/User.js";

export async function getDashboardStats(req, res, next) {
  try {
    const [totalPosts, totalCategories, totalUsers, totalComments] = await Promise.all([
      Article.countDocuments(),
      Category.countDocuments(),
      User.countDocuments(),
      Comment.countDocuments(),
    ]);

    res.json({ data: { totalPosts, totalCategories, totalUsers, totalComments } });
  } catch (error) {
    next(error);
  }
}