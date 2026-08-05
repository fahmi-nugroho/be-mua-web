import type { NextFunction, Request, Response } from "express";
import userService from "../services/user.service.ts";
import { ResponseError } from "../error/response-error.ts";

const getUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await userService.getUser(req.query);
    res.status(200).json({
      message: "Data user berhasil didapatkan",
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await userService.createUser(req.body);

    res.status(201).json({
      message: "Data user berhasil ditambahkan",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  const userId = parseInt(req.params["userId"] as string);
  if (isNaN(userId)) {
    throw new ResponseError(404, "User tidak ditemukan");
  }

  const result = await userService.updateUser(userId, req.body);
  res.status(200).json({
    message: "Data user berhasil diedit",
    data: result,
  });
};

const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  const userId = parseInt(req.params["userId"] as string);
  if (isNaN(userId)) {
    throw new ResponseError(404, "User tidak ditemukan");
  }

  const result = await userService.deleteUser(userId);
  res.status(200).json({
    message: "Data user berhasil dihapus",
    data: result,
  });
};

export default {
  getUser,
  createUser,
  updateUser,
  deleteUser,
};
