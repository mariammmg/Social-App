
import { fileTypeFromBuffer } from "file-type";
import { AppError } from "../common/error/error.js";
import type { Request, Response, NextFunction } from "express";

export async function fileValidation(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if(!req.file)
    {
        return next();
    }

    const fileType = await fileTypeFromBuffer(req.file.buffer);

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "image/bmp",
      "image/tiff",
      "image/avif",
      "image/x-icon"
    ];

    if (!fileType || !allowedTypes.includes(fileType.mime)) {
      throw new AppError("Invalid file content", 400);
    }

    

    return next();
  } catch (error) {
    next(error);
  }
}
