import type { NextFunction, Request, Response } from "express";
import { ResponseError } from "../error/response-error.ts";
import portofolioService from "../services/portofolio.service.ts";
import { cleanupUploadedFiles } from "../utils/clear-upload.ts";

const getPortofolio = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await portofolioService.getPortofolio(req.query);
    res.status(200).json({
      message: "Data portofolio berhasil didapatkan",
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

const createPortofolio = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const files = req.files;
    if (!files || Array.isArray(files)) {
      throw new ResponseError(400, "beforeImage dan afterImage wajib diunggah");
    }

    const beforeImage = files["beforeImage"]?.[0];
    const afterImage = files["afterImage"]?.[0];
    if (!beforeImage || !afterImage) {
      throw new ResponseError(400, "beforeImage dan afterImage wajib diunggah");
    }

    const result = await portofolioService.createPortofolio(req.body, {
      beforeImage,
      afterImage,
    });
    await cleanupUploadedFiles(req.files);
    res.status(201).json({
      message: "Data portofolio berhasil ditambahkan",
      data: result,
    });
  } catch (error) {
    await cleanupUploadedFiles(req.files);
    next(error);
  }
};

const updatePortofolio = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const files = req.files;
    let beforeImage;
    let afterImage;
    if (files && !Array.isArray(files)) {
      beforeImage = files["beforeImage"]?.[0];
      afterImage = files["afterImage"]?.[0];
    }

    const portofolioId = parseInt(req.params["portofolioId"] as string);
    if (isNaN(portofolioId)) {
      throw new ResponseError(404, "Portofolio tidak ditemukan");
    }
    const result = await portofolioService.updatePortofolio(
      portofolioId,
      req.body,
      {
        beforeImage,
        afterImage,
      },
    );
    await cleanupUploadedFiles(req.files);
    res.status(200).json({
      message: "Data portofolio berhasil diedit",
      data: result,
    });
  } catch (error) {
    await cleanupUploadedFiles(req.files);
    next(error);
  }
};

const deletePortofolio = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const portofolioId = parseInt(req.params["portofolioId"] as string);
  if (isNaN(portofolioId)) {
    throw new ResponseError(404, "Portofolio tidak ditemukan");
  }
  const result = await portofolioService.deletePortofolio(portofolioId);
  res.status(200).json({
    message: "Data portofolio berhasil dihapus",
    data: result,
  });
};

export default {
  getPortofolio,
  createPortofolio,
  updatePortofolio,
  deletePortofolio,
};
