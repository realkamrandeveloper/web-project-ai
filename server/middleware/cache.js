const responseCache = new Map();

export function cacheResponse(keyFactory, ttlSeconds = 60) {
  return (req, res, next) => {
    if (req.method !== "GET") return next();

    const key = typeof keyFactory === "function" ? keyFactory(req) : keyFactory;
    const cached = responseCache.get(key);

    if (cached && cached.expiresAt > Date.now()) {
      res.set("X-Cache", "HIT");
      return res.status(200).json(cached.payload);
    }

    const originalJson = res.json.bind(res);
    res.json = (payload) => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        responseCache.set(key, { payload, expiresAt: Date.now() + ttlSeconds * 1000 });
      }
      res.set("X-Cache", "MISS");
      return originalJson(payload);
    };

    next();
  };
}

export function clearCache() {
  responseCache.clear();
}