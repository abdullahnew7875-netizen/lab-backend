import { RequestHandler } from "express";
import jwt from "jsonwebtoken";

// JWT middleware: runs before a protected route
export const requireAuth = (secret: string): RequestHandler => (req, res, next) => {
  const [type, token] = (req.headers.authorization ?? "").split(" ");
  try {
    if (type !== "Bearer" || !token) throw new Error("missing token");
    const payload = jwt.verify(token, secret) as { userId: number };
    res.locals.userId = payload.userId;
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
};
