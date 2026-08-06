import { prisma } from "../config/prisma.ts";
import { ResponseError } from "../error/response-error.ts";
import { generateAccessToken } from "../utils/jwt.ts";
import { loginValidation } from "../validation/auth.validation.ts";
import { validate } from "../validation/validation.ts";
import argon2 from "argon2";
import jwt from "jsonwebtoken";

const login = async (request: any) => {
  const loginRequest = validate(loginValidation, request);

  const user = await prisma.user.findUnique({
    where: { email: loginRequest.email },
  });

  if (!user) {
    throw new ResponseError(401, "Email or password wrong");
  }
  const { password, ...userWithoutPassword } = user;
  const valid = await argon2.verify(password, loginRequest.password);

  if (!valid) {
    throw new ResponseError(401, "Email or password wrong");
  }

  const token = generateAccessToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  return {
    user: userWithoutPassword,
    token: token,
  };
};

export default {
  login,
};
