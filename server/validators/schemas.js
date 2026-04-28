import { z } from "zod";

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid MongoDB ObjectId");

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80),
    email: z.string().email(),
    password: z.string().min(8).max(120),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8),
  }),
});

export const articleCreateSchema = z.object({
  body: z.object({
    title: z.string().min(6).max(220),
    slug: z.string().min(3).max(240).optional(),
    excerpt: z.string().min(20).max(360),
    content: z.string().min(50),
    image: z.string().url().optional(),
    category: objectId,
    tags: z.string().optional(),
    status: z.enum(["draft", "published"]).optional(),
  }),
});

export const articleUpdateSchema = z.object({
  params: z.object({ id: objectId }),
  body: articleCreateSchema.shape.body.partial(),
});

export const categorySchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80),
    slug: z.string().min(2).max(100).optional(),
  }),
});

export const categoryUpdateSchema = z.object({
  params: z.object({ id: objectId }),
  body: categorySchema.shape.body.partial(),
});

export const commentCreateSchema = z.object({
  params: z.object({ articleId: objectId }),
  body: z.object({
    user: z.string().min(2).max(80),
    text: z.string().min(2).max(1000),
  }),
});

export const contactSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80),
    email: z.string().email(),
    message: z.string().min(10).max(2500),
  }),
});

export const newsletterSchema = z.object({
  body: z.object({
    email: z.string().email(),
  }),
});

export const userCreateSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80),
    email: z.string().email(),
    password: z.string().min(8).max(120),
    role: z.enum(["admin", "editor", "journalist", "reader"]).default("reader"),
  }),
});

export const userUpdateSchema = z.object({
  params: z.object({ id: objectId }),
  body: z.object({
    name: z.string().min(2).max(80).optional(),
    email: z.string().email().optional(),
    role: z.enum(["admin", "editor", "journalist", "reader"]).optional(),
  }),
});