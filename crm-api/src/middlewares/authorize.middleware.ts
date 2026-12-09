import { Response, NextFunction } from "express";
import { ForbiddenError, UnauthorizedError } from "../utils/error";
import { AuthenticatedRequest } from "../module/auth/auth.interface";
import { RoleName } from "../constants/roles";

export const authorizeRoles = (...roles: RoleName[]) => {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new UnauthorizedError("Login karo pehle"));
    }

    if (!roles.includes(req.user.role)) {
      return next(new ForbiddenError("Tujhe iska access nahi hai"));
    }

    next();
  };
};
