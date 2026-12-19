import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import {AppError} from "../common/error/error.js";

export interface AuthRequest extends Request {
  user?: jwt.JwtPayload;
}

export function authGuard(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  try {
    const authorization = req.headers.authorization!;

    if (!authorization) {
      throw new AppError("Not authorized", 401);
    }

    const token = authorization.split(" ")[1];

    if (!token) {
      throw new AppError("Token is required", 401);
    }

    const payload = jwt.verify(
      token,
      process.env.SECRET_KEY!
    ) as jwt.JwtPayload;

    req.user = payload;

    next();
  } catch (error) {
    next(error);
  }
}