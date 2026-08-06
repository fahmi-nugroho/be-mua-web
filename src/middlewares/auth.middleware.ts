import type { NextFunction, Request, Response } from "express";
import { ResponseError } from "../error/response-error.ts";
import type { JwtPayload } from "jsonwebtoken";
import { verifyAccessToken } from "../utils/jwt.ts";

const checkAuth = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authorization = req.header("Authorization");

    if (!authorization) {
      throw new ResponseError(401, "Unauthorized");
    }

    const [type, token] = authorization.split(" ");

    if (type !== "Bearer" || !token) {
      throw new ResponseError(401, "Invalid token");
    }

    try {
      const payload = verifyAccessToken(token) as JwtPayload;

      req.user = payload;

      next();
    } catch {
      throw new ResponseError(401, "Invalid or expired token");
    }
  } catch (error) {
    next(error);
  }
};

export default checkAuth;
