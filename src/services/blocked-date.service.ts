import { prisma } from "../config/prisma.ts";
import { ResponseError } from "../error/response-error.ts";
import {
  createBlockedDateValidation,
  updateBlockedDateValidation,
} from "../validation/blocked-date.validation.ts";
import { validate } from "../validation/validation.ts";

const getBlockedDate = async (request: any) => {
  const now = new Date();

  const startDate = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
  
  const endDate = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    0,
    23,
    59,
    59,
    999,
  );

  return prisma.blockedDate.findMany({
    where: {
      startAt: {
        lt: new Date(request.endAt || endDate),
      },
      endAt: {
        gt: new Date(request.startAt || startDate),
      },
    },
    orderBy: {
      startAt: "asc",
    },
  });
};

const createBlockedDate = async (request: any) => {
  const createRequest = validate(createBlockedDateValidation, request);

  return prisma.blockedDate.create({
    data: createRequest,
  });
};

const updateBlockedDate = async (id: number, request: any) => {
  const updateRequest = validate(updateBlockedDateValidation, request);

  const totalBlockedDateInDatabase = await prisma.blockedDate.count({
    where: {
      id: id,
    },
  });

  if (totalBlockedDateInDatabase != 1) {
    throw new ResponseError(404, "Blocked Date tidak ditemukan");
  }

  return prisma.blockedDate.update({
    where: {
      id: id,
    },
    data: updateRequest,
  });
};

const deleteBlockedDate = async (id: number) => {
  const totalBlockedDateInDatabase = await prisma.blockedDate.count({
    where: {
      id: id,
    },
  });

  if (totalBlockedDateInDatabase != 1) {
    throw new ResponseError(404, "Blocked Date tidak ditemukan");
  }

  return prisma.blockedDate.delete({
    where: { id: id },
  });
};

export default {
  getBlockedDate,
  createBlockedDate,
  updateBlockedDate,
  deleteBlockedDate,
};
