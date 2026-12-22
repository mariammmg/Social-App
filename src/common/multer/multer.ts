
import multer from "multer";
import { AppError } from "../../common/error/error.js";

export function toBytes(size: number, unit: string) {
  switch (unit.toLowerCase()) {
    case "kb":
      return size * 1024;
    case "mb":
      return size * 1024 * 1024;
    case "gb":
      return size * 1024 * 1024 * 1024;
    default:
      return size;
  }
}

export function multerupload(filesize: number) {
  return multer({
    fileFilter: function (req, file, cb) {
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/webp",
        "image/svg+xml",
        "image/bmp",
        "image/tiff",
        "image/x-icon",
        "image/avif"
      ];

      if (!allowedTypes.includes(file.mimetype)) {
        return cb(new AppError("Invalid file type", 400));
      }

      cb(null, true);
    },

    storage: multer.memoryStorage(),

    limits: {
      fileSize: filesize
    }
  });
}

export function uploadFile(fileName: string, filesize: number) {
  return multerupload(filesize).single(fileName);
}
