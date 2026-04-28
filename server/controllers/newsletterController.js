export async function subscribeNewsletter(req, res) {
  res.status(201).json({
    message: "Subscribed",
    email: req.validated.body.email,
  });
}