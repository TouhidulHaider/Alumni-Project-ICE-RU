import { NextFunction, Request, Response } from "express";
import jwt, { Secret } from "jsonwebtoken";

import { ENV } from "../config/env.js";
import User from "../models/user.model.js";
import { IUser } from "../types/user.types.js";
import { ApiError } from "../utils/apiError.js";
import { asyncErrorHandler } from "./asyncErrorHandler.js";

export const isAuthenticatedUser = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const authToken = req.cookies?.ruice_aulg || req.headers.authorization?.split(" ")[1];

    if (!authToken) {
      return next(new ApiError(401, "Unauthorized: Please login to access this resource"));
    }

    const decodedData = jwt.verify(authToken, ENV.JWT_SECRET as Secret) as {
      id: string;
      email: string;
      role: string;
    };

    const user = await User.findOne({ _id: decodedData.id }).select(
      "-password -otp -otpExpiresAt -resetPasswordToken -resetPasswordTokenExpires"
    );

    if (!user) {
      return next(new ApiError(401, "User not found"));
    }

    req.user = user;
    next();
  }
);

export const authorizeRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as IUser;

    if (!user || !user.role || !roles.includes(user.role)) {
      return next(new ApiError(403, `Role: ${user.role} is not allowed to access this resource`));
    }
    next();
  };
};
