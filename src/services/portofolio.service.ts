import { prisma } from "../config/prisma.ts";
import { ResponseError } from "../error/response-error.ts";
import {
  createPortofolioValidation,
  updatePortofolioValidation,
} from "../validation/portofolio.validation.ts";
import { validate } from "../validation/validation.ts";
import fs from "fs";

const getPortofolio = async (request: any) => {
  const { page = 1, pageSize = 10 } = request;
  const skip = (page - 1) * pageSize;

  const [data, totalItems] = await prisma.$transaction([
    prisma.portofolio.findMany({
      skip: skip,
      take: parseInt(pageSize),
    }),
    prisma.portofolio.count(),
  ]);

  const totalPages = Math.ceil(totalItems / pageSize);

  return {
    data,
    meta: {
      page,
      pageSize,
      totalItems,
      totalPages,
    },
  };
};

const createPortofolio = async (
  request: any,
  files: { imageBefore: Express.Multer.File; imageAfter: Express.Multer.File },
) => {
  const createRequest = validate(createPortofolioValidation, request);

  const fileBefore = fs.readFileSync(files.imageBefore.path);
  const base64Before = `data:${files.imageBefore.mimetype};base64,${fileBefore.toString("base64")}`;
  const fileAfter = fs.readFileSync(files.imageAfter.path);
  const base64After = `data:${files.imageAfter.mimetype};base64,${fileAfter.toString("base64")}`;

  return prisma.portofolio.create({
    data: {
      ...createRequest,
      imageBefore: base64Before,
      imageAfter: base64After,
    },
  });
};

const updatePortofolio = async (
  id: number,
  request: any,
  files: {
    imageBefore: Express.Multer.File | undefined;
    imageAfter: Express.Multer.File | undefined;
  },
) => {
  const totalPortofolioInDatabase = await prisma.portofolio.count({
    where: { id: id },
  });

  if (totalPortofolioInDatabase != 1) {
    throw new ResponseError(404, "Portofolio tidak ditemukan");
  }

  const updateRequest = validate(updatePortofolioValidation, request);
  const tempData = updateRequest || {};
  if (files.imageBefore) {
    const fileBefore = fs.readFileSync(files.imageBefore.path);
    tempData.base64Before = `data:${files.imageBefore.mimetype};base64,${fileBefore.toString("base64")}`;
  }
  if (files.imageAfter) {
    const fileAfter = fs.readFileSync(files.imageAfter.path);
    tempData.base64After = `data:${files.imageAfter.mimetype};base64,${fileAfter.toString("base64")}`;
  }
  return prisma.portofolio.update({
    where: { id: id },
    data: tempData,
  });
};

const deletePortofolio = async (id: number) => {
  const totalPortofolioInDatabase = await prisma.portofolio.count({
    where: { id: id },
  });

  if (totalPortofolioInDatabase != 1) {
    throw new ResponseError(404, "Portofolio tidak ditemukan");
  }

  return prisma.portofolio.delete({
    where: { id: id },
  });
};

export default {
  getPortofolio,
  createPortofolio,
  updatePortofolio,
  deletePortofolio,
};
