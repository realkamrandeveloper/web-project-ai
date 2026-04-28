import { uploadImageBuffer } from "../config/cloudinary.js";

export async function uploadImage(req, res, next) {
  try {
    if (!req.file) return res.status(422).json({ message: "Image file is required" });
    const result = await uploadImageBuffer(req.file.buffer);
    res.status(201).json({ data: { url: result.secure_url, publicId: result.public_id } });
  } catch (error) {
    next(error);
  }
}