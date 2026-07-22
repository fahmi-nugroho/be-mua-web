import type { NextFunction, Request, Response } from "express";

// NOTE Fungsi penengah (misal: cek token JWT, error handler)
const checkAuth = (req: Request, res: Response, next: NextFunction) => {
  console.log('Ini adalah test middleware')
  next();
};

export default checkAuth;
