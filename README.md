# Rozanama News

Rozanama News is a production-style full-stack news platform with a premium responsive UI, dark theme default, route-level SEO metadata, lightweight React Three Fiber effects, Framer Motion transitions, and a scalable Express/MongoDB API.

## What Is Included

- `src/App.tsx`: Build-verified interactive frontend experience for the current Vite runtime.
- `client/app`: Next.js App Router scaffold with metadata, robots, sitemap, route entries, and shared UI experience.
- `server`: Express API with MongoDB models, JWT auth, role guards, validation, rate limiting, response caching, Cloudinary uploads, comments, newsletter, and Gmail SMTP contact mail.
- `.env.example`: Complete environment variable reference.

## Frontend Features

- Home page with full-bleed newsroom hero, subtle 3D animated background, breaking ticker, featured slider, category previews, trending stories, and newsletter signup.
- Latest news page with skeleton loading and load-more pagination behavior.
- Dynamic category, article, and search experiences.
- Article pages with rich content, author/date metadata, share actions, related articles, and comments.
- About, team, contact, admin dashboard, and animated 404 page.
- Global search, sticky navbar, dark/light mode toggle, responsive mobile menu, accessible focus states, lazy images, and page transitions.

## Backend API

Base URL: `http://localhost:5000/api`

- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
- `GET /articles`, `GET /articles/:slug`, `POST /articles`, `PATCH /articles/:id`, `DELETE /articles/:id`
- `GET /categories`, `POST /categories`, `PATCH /categories/:id`, `DELETE /categories/:id`
- `GET /comments/:articleId`, `POST /comments/:articleId`, `DELETE /comments/:id`
- `POST /contact`
- `POST /newsletter`
- `GET /dashboard/stats`
- `POST /uploads/image`
- `GET /users`, `POST /users`, `PATCH /users/:id`, `DELETE /users/:id`

Protected routes require `Authorization: Bearer <jwt>`. Admin/editor routes are guarded with role middleware.

## Setup

1. Install dependencies if needed: `npm install`
2. Copy `.env.example` to `.env` and fill MongoDB, JWT, Cloudinary, and Gmail SMTP values.
3. Start the API: `node server/index.js`
4. Start the build-verified frontend preview: `npm run dev`
5. Optional Next App Router runtime: `npx next dev client -p 3000`

## Production Notes

- Use MongoDB Atlas or a managed MongoDB instance with IP restrictions.
- Store `JWT_SECRET`, Cloudinary, and Gmail credentials in the hosting provider secret manager.
- Put the Express API behind HTTPS and a reverse proxy.
- Configure image domains in `client/next.config.mjs` before deploying additional media providers.
- Replace the demo admin login in the UI with real API login once seeding the first admin user.

## Verification

The current Vite application is verified with `npm run build` through the provided build tool. The API requires a configured MongoDB connection and external service credentials to run end-to-end.