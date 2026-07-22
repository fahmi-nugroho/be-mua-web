import { prisma } from "../config/prisma.ts";

// NOTE (Opsional tapi disarankan) Tempat menaruh logika bisnis/query database
export const getAllUsers = async () => {
  console.log('Tulis aksi ke db menggunakan prisma di file ini')
  return true;
};
