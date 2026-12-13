import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";

interface AuthUser {
  id: string;
  username: string;
  role: "admin" | "customer";
}

export function authenticateUser(
  req: Request, res: Response, next: NextFunction
) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).send({ message: "Authentication required" });
    return;
  }
  const token = authHeader.split(" ")[1];
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET!) as AuthUser;
    res.locals.user = user;
  } catch {
    res.status(401).send({ message: "Invalid or expired token" });
    return;
  }
  next();
}

export function requireAdmin(
  _req: Request, res: Response, next: NextFunction
) {
  if (res.locals.user?.role !== "admin") {
    res.status(403).send({ message: "Administrator access required" });
    return;
  }
  next();
}