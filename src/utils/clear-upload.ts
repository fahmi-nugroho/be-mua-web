import { type Request } from "express";
import { unlink } from "node:fs/promises";

export const cleanupUploadedFiles = async (files: Request["files"]) => {
  if (!files) return;
  const fileList = Array.isArray(files) ? files : Object.values(files).flat();
  await Promise.all(fileList.map((file) => unlink(file.path).catch(() => {})));
};
