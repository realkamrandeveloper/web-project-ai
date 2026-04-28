import Comment from "../models/Comment.js";

export async function listComments(req, res, next) {
  try {
    const comments = await Comment.find({ articleId: req.params.articleId }).sort({ createdAt: -1 });
    res.json({ data: comments });
  } catch (error) {
    next(error);
  }
}

export async function createComment(req, res, next) {
  try {
    const comment = await Comment.create({
      articleId: req.params.articleId,
      user: req.validated.body.user,
      text: req.validated.body.text,
    });
    res.status(201).json({ data: comment });
  } catch (error) {
    next(error);
  }
}

export async function deleteComment(req, res, next) {
  try {
    const comment = await Comment.findByIdAndDelete(req.params.id);
    if (!comment) return res.status(404).json({ message: "Comment not found" });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}