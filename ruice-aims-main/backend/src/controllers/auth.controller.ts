import crypto from "crypto";
import { NextFunction, Request, Response } from "express";

import { ENV } from "../config/env.js";
import { asyncErrorHandler } from "../middlewares/asyncErrorHandler.js";
import User from "../models/user.model.js";
import { approvalEmailTemplate, resetPasswordEmailTemplate } from "../templates/emailTemplate.js";
import { ApiError } from "../utils/apiError.js";
import { clearCookie, setCookie } from "../utils/cookies.js";
import { getDataFromId } from "../utils/data.js";
import { sendLink, sendOTP } from "../utils/email.js";
import { validateAndClearResetToken } from "../utils/jwtToken.js";
import { validateAndClearOTP } from "../utils/otp.js";
import { matchUniIdWithEmail, verifyUniEmail, verifyUniId } from "../utils/verifyStudent.js";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordBodySchema,
  resetPasswordParamsSchema,
} from "../validators/auth.schema.js";

export const register = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return next(new ApiError(400, parsed.error.errors[0].message));
    }

    const { fullName, uniId, email, password } = parsed.data;
    const { session, batchNo, graduationYear, role } = await getDataFromId(uniId);

    const existingUser = await User.findOne({
      $or: [{ email }, { uniId }],
    });

    const isValidUniId = verifyUniId(uniId);
    const isValidUniEmail = verifyUniEmail(email);

    if (existingUser) {
      return next(
        new ApiError(
          400,
          existingUser.isApproved
            ? "User already exists. Please log in."
            : isValidUniEmail.isValid
              ? "A verification email has been already sent to your email address. Please verify your account."
              : "User is pending approval. Please wait for admin approval."
        )
      );
    }

    if (!isValidUniId.isValid) {
      return next(new ApiError(400, isValidUniId.reason || "Invalid university ID"));
    }

    if (isValidUniEmail.isValid) {
      // Check if the email matches the university ID
      const emailMatchesUniId = matchUniIdWithEmail(uniId, email);

      if (!emailMatchesUniId.isValid) {
        return next(
          new ApiError(400, emailMatchesUniId.reason || "Email does not match university ID")
        );
      }

      const user = new User({
        fullName,
        uniId,
        email,
        password,
        session,
        batchNo,
        graduationYear,
        role,
        isApprovalNeeded: false,
      });

      const otp = user.getOTP();
      await user.save({ validateBeforeSave: false });

      await sendOTP(email, otp);
      res.status(200).json({
        success: true,
        message:
          "A verification email has been sent to your email address. Please verify your account.",
        isApprovalNeed: user.isApprovalNeeded,
      });
      return;
    }

    // Verify student credentials with external API
    try {
      const response = await fetch("https://ice.tservice.tech/api/ru-student-verification/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          student_id: uniId,
          registration_no: password,
        }),
      });

      if (!response.ok) {
        // Fallback: Manual approval required
        const user = new User({
          fullName,
          uniId,
          email,
          password,
          session,
          batchNo,
          graduationYear,
          role,
          isApproved: false,
        });
        await user.save();

        res.status(200).json({
          success: true,
          isApprovalNeeded: user.isApprovalNeeded,
          message: "Your account is pending approval. You will receive an email once approved.",
        });
        return;
      }
      const user = new User({
        fullName,
        email,
        uniId,
        password,
      });

      const otp = user.getOTP();
      await user.save({ validateBeforeSave: false });

      await sendOTP(email, otp);
      res.status(200).json({
        success: true,
        message:
          "A verification email has been sent to your email address. Please verify your account.",
        isApprovalNeed: user.isApprovalNeeded,
      });
      return;
    } catch (error) {
      // Fallback: Manual approval required
      const user = new User({
        fullName,
        uniId,
        email,
        password,
        session,
        batchNo,
        graduationYear,
        role,
        isApproved: false,
      });
      await user.save();

      res.status(200).json({
        success: true,
        isApprovalNeeded: user.isApprovalNeeded,
        message: "Your account is pending approval. You will receive an email once approved.",
      });
    }
  }
);

// Function to verify the OTP sent to the user's email during registration
export const verifyOtp = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return next(new ApiError(400, "Email and OTP are required."));
    }

    const user = await User.findOne({ email }).select("+otp +otpExpires");

    if (!user) {
      return next(new ApiError(404, "User not found."));
    }

    if (user.isApproved) {
      return next(new ApiError(400, "Account already verified."));
    }

    if (!user.otp || !user.otpExpires) {
      return next(new ApiError(400, "Invalid or expired OTP"));
    }

    const isOtpValid = user.otp === otp;

    if (!isOtpValid) {
      return next(new ApiError(400, "Invalid OTP. Please try again."));
    }

    await validateAndClearOTP(user);

    user.isApproved = true;
    user.isApprovalNeeded = undefined;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    const token = user.getAuthToken();
    setCookie(res, "ruice_aulg", token);

    res.status(200).json({
      message: "Account verified successfully.",
      user: {
        id: user._id,
        fullName: user.fullName,
        uniId: user.uniId,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
      },
    });
  }
);

// Function to send verification email for manually approved users
export const sendApprovalLink = asyncErrorHandler(async (req: Request, res: Response) => {
  const { uniId } = req.params;

  const user = await User.findOne({ uniId });
  if (!user || user.isApproved) {
    res.status(404).json({ message: "User not found or already approved" });
    return;
  }

  const token = crypto.randomBytes(20).toString("hex");
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
  user.otp = crypto.createHash("sha256").update(token).digest("hex");
  user.otpExpires = expires;
  await user.save({ validateBeforeSave: false });

  // const link = `${req.protocol}://${req.get("host")}/api/v1/auth/approval/accept/${token}`;
  const link = `${ENV.CLIENT_URL}/approval/accept/${token}`;
  await sendLink(user.email, approvalEmailTemplate, link);

  res.status(200).json({
    message: `Approval email sent to ${user.email}.`,
  });
  return;
});

// Function to verify the email using the token
export const acceptApproval = asyncErrorHandler(async (req: Request, res: Response) => {
  const { token } = req.params;

  if (!token || typeof token !== "string") {
    res.status(400).json({ message: "Invalid or missing token" });
    return;
  }

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    otp: hashedToken,
    otpExpires: { $gt: new Date() },
  });

  if (!user) {
    res.status(400).json({ message: "Invalid or expired token" });
    return;
  }

  if (user.isApproved) {
    res.status(400).json({ message: "User is already verified." });
    return;
  }

  user.isApproved = true;
  user.isApprovalNeeded = undefined;
  user.otp = undefined;
  user.otpExpires = undefined;
  await user.save();

  const jwtToken = user.getAuthToken();
  setCookie(res, "ruice_aulg", jwtToken);

  res.status(200).json({
    message: "Email verified successfully. You are now logged in.",
    user: {
      id: user._id,
      fullName: user.fullName,
      uniId: user.uniId,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
    },
  });
  return;
});

export const login = asyncErrorHandler(async (req: Request, res: Response, next: NextFunction) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return next(new ApiError(400, parsed.error.errors[0].message));
  }

  const { uniIdOrEmail, password } = parsed.data;

  // Find user by email or student ID
  const user = await User.findOne({
    $or: [{ email: uniIdOrEmail.toLowerCase() }, { uniId: uniIdOrEmail }],
  }).select("+password");

  if (!user) {
    return next(new ApiError(401, "Invalid credentials. Please try again."));
  }

  // Check if the user is approved
  if (!user.isApproved) {
    return next(new ApiError(403, "Your account is awaiting approval. Please try again later."));
  }

  // Verify password
  const isPassMatched = await user.comparePassword(password);
  if (!isPassMatched) {
    return next(new ApiError(401, "Invalid credentials. Please try again."));
  }

  const authToken = user.getAuthToken();
  setCookie(res, "ruice_aulg", authToken);
  user.lastLogin = new Date();
  await user.save();

  res.status(200).json({
    success: true,
    message: "Logged in successfully",
    user: {
      id: user._id,
      fullName: user.fullName,
      uniId: user.uniId,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
    },
  });
});

export const logout = asyncErrorHandler(async (req: Request, res: Response) => {
  clearCookie(res, "ruice_aulg");
  res.status(200).json({ success: true, message: "Logged out successfully" });
});

export const forgotPassword = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const parsed = forgotPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return next(new ApiError(400, parsed.error.errors[0].message));
    }

    const { email } = parsed.data;
    const user = await User.findOne({ email }).select(
      "+resetPasswordToken +resetPasswordTokenExpires"
    );

    if (!user) {
      return next(new ApiError(404, "User not found."));
    }

    if (!user.isApproved) {
      return next(
        new ApiError(403, "Your account is not approved yet. Please try again after approval.")
      );
    }

    if (
      user.resetPasswordToken &&
      user.resetPasswordTokenExpires &&
      user.resetPasswordTokenExpires > new Date()
    ) {
      return next(
        new ApiError(
          400,
          "A password reset request is already in progress. Please check your email for the reset link."
        )
      );
    }

    // Generate reset password token
    const resetToken = user.getResetPasswordToken();
    await user.save({ validateBeforeSave: false });

    // Send reset password link via email
    // const resetLink = `${req.protocol}://${req.get("host")}/api/v1/auth/password/reset/${resetToken}`;

    const resetLink = `${ENV.CLIENT_URL}/password/reset/${resetToken}`;

    await sendLink(email, resetPasswordEmailTemplate, resetLink);

    res.status(200).json({
      message: `A password reset link has been sent to ${user.email}. Please check your inbox to proceed.`,
    });
  }
);

export const resetPassword = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const parsedBody = resetPasswordBodySchema.safeParse(req.body);
    const parsedParams = resetPasswordParamsSchema.safeParse(req.params);

    if (!parsedBody.success) {
      return next(new ApiError(400, parsedBody.error.errors[0].message));
    }

    if (!parsedParams.success) {
      return next(new ApiError(400, parsedParams.error.errors[0].message));
    }

    const { token } = parsedParams.data;
    const { newPassword } = parsedBody.data;

    // Find user by reset password token
    const resetPasswordToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordTokenExpires: { $gt: new Date() },
    });

    if (!user) {
      return next(new ApiError(404, "Invalid or expired reset token."));
    }

    await validateAndClearResetToken(user, token);

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordTokenExpires = undefined;
    await user.save();

    res.status(200).json({
      message: "Password has been reset successfully. You can now log in.",
    });
  }
);

export const authenticateUser = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) {
      return next(new ApiError(401, "Unauthorized access. Please log in."));
    }

    res.status(200).json({
      success: true,
      message: "User authenticated successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        uniId: user.uniId,
        email: user.email,
        role: user.role,
      },
    });
  }
);
