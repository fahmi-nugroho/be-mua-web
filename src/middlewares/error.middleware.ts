import type { NextFunction, Request, Response } from "express";
import { MulterError } from "multer";
import { Prisma } from "../../generated/prisma/client.ts";
import { ResponseError } from "../error/response-error.ts";

const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // TODO Bisa dipasang logger
  console.error(err);

  // ==========================================
  // Application Error
  // ==========================================
  if (err instanceof ResponseError) {
    return res.status(err.status).json({
      errors: err.message,
    });
  }

  // ==========================================
  // Multer Error
  // ==========================================
  if (err instanceof MulterError) {
    return res.status(400).json({
      errors: err.message,
    });
  }

  // ==========================================
  // Prisma Known Request Error
  // ==========================================
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case "P2000":
        return res.status(400).json({
          errors: "Value is too long for the field",
        });

      case "P2002":
        return res.status(409).json({
          errors: "Data already exists",
        });

      case "P2003":
        return res.status(409).json({
          errors: "Related data does not exist",
        });

      case "P2011":
        return res.status(400).json({
          errors: "Required field cannot be null",
        });

      case "P2014":
        return res.status(400).json({
          errors: "Invalid relation",
        });

      case "P2025":
        return res.status(404).json({
          errors: "Data not found",
        });

      default:
        return res.status(500).json({
          errors: "Database operation failed",
        });
    }
  }

  // ==========================================
  // Prisma Validation Error
  // ==========================================
  if (err instanceof Prisma.PrismaClientValidationError) {
    return res.status(400).json({
      errors: "Invalid database request",
    });
  }

  // ==========================================
  // Prisma Initialization Error
  // ==========================================
  if (err instanceof Prisma.PrismaClientInitializationError) {
    return res.status(500).json({
      errors: "Database connection failed",
    });
  }

  // ==========================================
  // Prisma Unknown Request Error
  // ==========================================
  if (err instanceof Prisma.PrismaClientUnknownRequestError) {
    return res.status(500).json({
      errors: "Database operation failed",
    });
  }

  // ==========================================
  // Prisma Rust Panic
  // ==========================================
  if (err instanceof Prisma.PrismaClientRustPanicError) {
    return res.status(500).json({
      errors: "Internal server error",
    });
  }

  // ==========================================
  // Unknown Error
  // ==========================================
  return res.status(500).json({
    errors: "Internal server error",
  });
};

export { errorMiddleware };