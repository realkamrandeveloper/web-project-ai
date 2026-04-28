import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    articleId: { type: mongoose.Schema.Types.ObjectId, ref: "Article", required: true, index: true },
    user: { type: String, required: true, trim: true },
    text: { type: String, required: true, trim: true, maxlength: 1000 },
  },
  { timestamps: true },
);

export default mongoose.model("Comment", commentSchema);