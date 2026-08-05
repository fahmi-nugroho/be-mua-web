import type { NextFunction, Request, Response } from "express";
import { ResponseError } from "../error/response-error.ts";
import blockedDateService from "../services/blocked-date.service.ts";

const getBlockedDate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await blockedDateService.getBlockedDate(req.query);
    res.status(200).json({
      message: "Data blocked date berhasil didapatkan",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
const createBlockedDate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await blockedDateService.createBlockedDate(req.body);
    res.status(201).json({
      message: "Data blocked date berhasil ditambahkan",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
const updateBlockedDate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const blockedDateId = parseInt(req.params["blockedDateId"] as string);

    if (isNaN(blockedDateId)) {
      throw new ResponseError(404, "Blocked date tidak ditemukan");
    }

    const result = await blockedDateService.updateBlockedDate(
      blockedDateId,
      req.body,
    );
    res.status(200).json({
      message: "Data blocked date berhasil diedit",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
const deleteBlockedDate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const blockedDateId = parseInt(req.params["blockedDateId"] as string);

    if (isNaN(blockedDateId)) {
      throw new ResponseError(404, "Blocked date tidak ditemukan");
    }

    const result = await blockedDateService.deleteBlockedDate(blockedDateId);
    res.status(200).json({
      message: "Data blocked date berhasil dihapus",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  getBlockedDate,
  createBlockedDate,
  updateBlockedDate,
  deleteBlockedDate,
};
