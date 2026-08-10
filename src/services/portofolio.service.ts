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
  files: { beforeImage: Express.Multer.File; afterImage: Express.Multer.File },
) => {
  const createRequest = validate(createPortofolioValidation, request);

  const fileBefore = fs.readFileSync(files.beforeImage.path);
  const base64Before = `data:${files.beforeImage.mimetype};base64,${fileBefore.toString("base64")}`;
  const fileAfter = fs.readFileSync(files.afterImage.path);
  const base64After = `data:${files.afterImage.mimetype};base64,${fileAfter.toString("base64")}`;

  return prisma.portofolio.create({
    data: {
      ...createRequest,
      beforeImage: base64Before,
      afterImage: base64After,
    },
  });
};

const updatePortofolio = async (
  id: number,
  request: any,
  files: {
    beforeImage: Express.Multer.File | undefined;
    afterImage: Express.Multer.File | undefined;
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
  if (files.beforeImage) {
    const fileBefore = fs.readFileSync(files.beforeImage.path);
    tempData.beforeImage = `data:${files.beforeImage.mimetype};base64,${fileBefore.toString("base64")}`;
  }
  if (files.afterImage) {
    const fileAfter = fs.readFileSync(files.afterImage.path);
    tempData.afterImage = `data:${files.afterImage.mimetype};base64,${fileAfter.toString("base64")}`;
  }
  return prisma.portofolio.update({
    where: { id: id },
    data: { ...tempData },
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
