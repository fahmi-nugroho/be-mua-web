import type { Request, Response } from "express";
import { getAllUsers } from "../services/test.service.ts";

// NOTE Mengatur logika request (req) dan response (res)
export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await getAllUsers();

    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
