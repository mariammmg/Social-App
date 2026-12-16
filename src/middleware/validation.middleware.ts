import { z } from "zod";
import { Request, Response, NextFunction, RequestHandler } from "express";
import { AppError } from "../common/error/error.js";

export function validationMiddleware<T>(dto: z.ZodType<T>): RequestHandler {
  return function (req: Request, res: Response, next: NextFunction) {
    const { success, data, error } = dto.safeParse(req.body);

    if (!success) {
      const messageArr = error.issues.map(
        (err) => `${err.path[0].toString()}: ${err.message}`
      );

      throw new AppError(messageArr.join(", "), 400);
    }

    req.body = data;

    next();
  };
}