import { prisma } from "../config/prisma.ts";
import { validate } from "../validation/validation.ts";
import {
  createUserValidation,
  updateUserValidation,
} from "../validation/user.validation.ts";
import { ResponseError } from "../error/response-error.ts";
import argon2 from "argon2";

const getUser = async (request: any) => {
  const { page = 1, pageSize = 10 } = request;
  const skip = (page - 1) * pageSize;

  const [data, totalItems] = await prisma.$transaction([
    prisma.user.findMany({
      skip: skip,
      take: parseInt(pageSize),
      omit: { password: true },
    }),
    prisma.user.count(),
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

const createUser = async (request: any) => {
  const createRequest = validate(createUserValidation, request);

  const hashedPassword = await argon2.hash(createRequest.password, {
    type: argon2.argon2id,
  });

  return prisma.user.create({
    data: { ...createRequest, password: hashedPassword },
    select: { fullName: true, email: true, role: true, createdAt: true },
  });
};

const updateUser = async (id: number, request: any) => {
  const totalUserInDatabase = await prisma.user.count({
    where: { id: id },
  });

  if (totalUserInDatabase != 1) {
    throw new ResponseError(404, "User tidak ditemukan");
  }

  const updateRequest = validate(updateUserValidation, request);

  let hashedPassword;
  if (updateRequest.password) {
    hashedPassword = await argon2.hash(updateRequest.password, {
      type: argon2.argon2id,
    });
  }

  return prisma.user.update({
    where: { id: id },
    data: { ...updateRequest, password: hashedPassword },
    select: { fullName: true, email: true, role: true, updatedAt: true },
  });
};

const deleteUser = async (id: number) => {
  const totalUserInDatabase = await prisma.user.count({
    where: { id: id },
  });

  if (totalUserInDatabase != 1) {
    throw new ResponseError(404, "User tidak ditemukan");
  }

  return prisma.user.delete({
    where: { id: id },
    select: { fullName: true, email: true, role: true, updatedAt: true },
  });
};

export default {
  getUser,
  createUser,
  updateUser,
  deleteUser,
};
