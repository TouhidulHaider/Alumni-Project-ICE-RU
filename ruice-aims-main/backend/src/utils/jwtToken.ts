import crypto from "crypto";
import jwt from "jsonwebtoken";

import { ENV } from "../config/env.js";
import { IUserDocument } from "../models/user.model.js";
import { ApiError } from "./apiError.js";

export const generateToken = (payload: object): string => {
  const token = jwt.sign(payload, ENV.JWT_SECRET, {
    expiresIn: "1d",
    algorithm: "HS256",
  });

  return token;
};

export const validateAndClearResetToken = async (
  user: IUserDocument,
  receivedToken: string
): Promise<void> => {
  if (
    !user.resetPasswordToken ||
    !user.resetPasswordTokenExpires ||
    user.resetPasswordTokenExpires.getTime() < Date.now()
  ) {
    user.resetPasswordToken = undefined;
    user.resetPasswordTokenExpires = undefined;
    await user.save();
    throw new ApiError(400, "Reset password token has expired or is invalid");
  }

  const hashedToken = crypto.createHash("sha256").update(receivedToken).digest("hex");

  if (user.resetPasswordToken !== hashedToken) {
    throw new ApiError(400, "Reset password token is invalid");
  }
};
