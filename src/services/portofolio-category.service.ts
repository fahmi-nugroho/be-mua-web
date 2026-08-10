import { prisma } from "../config/prisma.ts";
import { ResponseError } from "../error/response-error.ts";
import {
  createPortofolioCategoryValidation,
  updatePortofolioCategoryValidation,
} from "../validation/portofolio-category.validation.ts";

import { validate } from "../validation/validation.ts";

const getPortofolioCategory = async () => {
  return prisma.portofolioCategory.findMany();
};

const createPortofolioCategory = async (request: any) => {
  const createRequest = validate(createPortofolioCategoryValidation, request);

  return prisma.portofolioCategory.create({
    data: createRequest,
  });
};

const updatePortofolioCategory = async (id: number, request: any) => {
  const updateRequest = validate(updatePortofolioCategoryValidation, request);

  const totalPortofolioCategoryInDatabase =
    await prisma.portofolioCategory.count({
      where: {
        id: id,
      },
    });

  if (totalPortofolioCategoryInDatabase != 1) {
    throw new ResponseError(404, "Portofolio Category tidak ditemukan");
  }

  return prisma.portofolioCategory.update({
    where: { id: id },
    data: updateRequest,
  });
};

const deletePortofolioCategory = async (id: number) => {
  const totalPortofolioCategoryInDatabase =
    await prisma.portofolioCategory.count({
      where: {
        id: id,
      },
    });

  if (totalPortofolioCategoryInDatabase != 1) {
    throw new ResponseError(404, "Portofolio Category tidak ditemukan");
  }

  return prisma.portofolioCategory.delete({
    where: { id: id },
  });
};

export default {
  getPortofolioCategory,
  createPortofolioCategory,
  updatePortofolioCategory,
  deletePortofolioCategory,
};
