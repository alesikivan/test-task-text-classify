export function validateClassifyRequest(req, res, next) {
  const { text } = req.body;

  if (typeof text !== "string" || !text.trim()) {
    return res.status(400).json({ error: "Missing or invalid 'text' field" });
  }

  req.body.text = text.trim();

  next();
}
