import type { NextFunction, Request, Response } from "express";
import authService from "../services/auth.service.ts";

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.login(req.body);
    res.status(200).json({
      message: "Login berhasil",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  login,
};
