import type { NextFunction, Request, Response } from "express";
import { ResponseError } from "../error/response-error.ts";

const authorize =
  (...roles: string[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw new ResponseError(401, "Unauthorized");
      }

      if (!roles.includes(req.user.role)) {
        throw new ResponseError(403, "Forbidden");
      }

      next();
    } catch (error) {
      next(error);
    }
  };

export default authorize;