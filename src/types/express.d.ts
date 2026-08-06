import type { JwtPayload } from "jsonwebtoken";

// NOTE Menambahkan prroperti user ke dalam interface Request dari Express
declare module "express-serve-static-core" {
  interface Request {
    user?: JwtPayload;
  }
}

export {};