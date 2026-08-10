import type { NextFunction, Request, Response } from "express";
import { ResponseError } from "../error/response-error.ts";
import portofolioCategoryService from "../services/portofolio-category.service.ts";

const getPortofolioCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await portofolioCategoryService.getPortofolioCategory();

    res.status(200).json({
      message: "Data portofoio category berhasil didapatkan",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const createPortofolioCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await portofolioCategoryService.createPortofolioCategory(
      req.body,
    );

    res.status(201).json({
      message: "Data portofolio category berhasil ditambahkan",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updatePortofolioCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const portofolioCategoryId = parseInt(
      req.params["portofolioCategoryId"] as string,
    );

    if (isNaN(portofolioCategoryId)) {
      throw new ResponseError(404, "Portofolio category tidak ditemukan");
    }

    const result = await portofolioCategoryService.updatePortofolioCategory(
      portofolioCategoryId,
      req.body,
    );

    res.status(200).json({
      message: "Data portofolio category berhasil diedit",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deletePortofolioCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const portofolioCategoryId = parseInt(
      req.params["portofolioCategoryId"] as string,
    );

    if (isNaN(portofolioCategoryId)) {
      throw new ResponseError(404, "Portofolio category tidak ditemukan");
    }

    const result =
      await portofolioCategoryService.deletePortofolioCategory(
        portofolioCategoryId,
      );

    res.status(200).json({
      message: "Data portofolio category berhasil dihapus",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  getPortofolioCategory,
  createPortofolioCategory,
  updatePortofolioCategory,
  deletePortofolioCategory,
};
