import { NextFunction, Request, Response } from "express";

import { ApiError } from "../utils/apiError.js";
import { asyncErrorHandler } from "../middlewares/asyncErrorHandler.js";
import User from "../models/user.model.js";
import { setCookie } from "../utils/cookies.js";
import ApiFeatures from "../utils/apiFeatures.js";

export const getUserDetails = asyncErrorHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id);

  res.status(200).json({
    success: true,
    user: {
      id: user?._id,
      avatar: user?.avatar,
      fullName: user?.fullName,
      uniId: user?.uniId,
      email: user?.email,
      bio: user?.bio,
      graduationYear: user?.graduationYear,
      batchNo: user?.batchNo,
      session: user?.session,
      phoneNo: user?.phoneNo,
      experiences: user?.experiences,
      socialLinks: user?.socialLinks,
    },
  });
});

export const updatePassword = asyncErrorHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id).select("+password");

  if (!user) {
    return next(new ApiError(404, "User not found"));
  }

  const isPasswordMatched = await user.comparePassword(req.body.oldPassword);
  if (!isPasswordMatched) {
    return next(new ApiError(400, "Old password is incorrect"));
  }
  if (req.body.newPassword !== req.body.confirmPassword) {
    return next(new ApiError(400, "Password does not match"));
  }

  user.password = req.body.newPassword;
  await user.save();

  const token = user.getAuthToken();
  setCookie(res, "aulg", token);

  res.status(200).json({
    success: true,
    message: "Password updated successfully",
  });
});

export const updateProfile = asyncErrorHandler(async (req, res, next) => {
  const { fullName, email, avatar, bio, phoneNo, experiences, socialLinks } = req.body;
  const newUserData = {
    fullName,
    email,
    avatar,
    bio,
    phoneNo,
    experiences,
    socialLinks,
  };

  const user = await User.findByIdAndUpdate(req.user.id, newUserData, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
  });
});

export const getAllUser = asyncErrorHandler(async (req, res, next) => {
  const users = await User.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    users,
  });
});

export const getSingleUser = asyncErrorHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new ApiError(404, "User not found with this ID"));
  }

  res.status(200).json({
    success: true,
    user,
  });
});

export const updateUser = asyncErrorHandler(async (req, res, next) => {
  const newUserData = {
    name: req.body.fullName,
    email: req.body.email,
    role: req.body.role,
  };

  const user = await User.findByIdAndUpdate(req.params.id, newUserData, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    return next(new ApiError(404, `User not found with Id: ${req.params.id}`));
  }

  res.status(200).json({
    success: true,
    user,
  });
});

export const deleteUser = asyncErrorHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return next(new ApiError(400, `User not found with Id: ${req.params.id}`));
  }

  await user.deleteOne();
  res.status(200).json({
    success: true,
    message: "User deleted successfully",
  });
});

export const getUnapprovedUsers = asyncErrorHandler(
  async (req: Request, res: Response, _next: NextFunction) => {
    const unapprovedUsers = await User.find({ isApproved: false });
    if (!unapprovedUsers || unapprovedUsers.length === 0) {
      res.status(404).json({ message: "No unapproved users found" });
      return;
    }
    res.status(200).json(unapprovedUsers);
  }
);

export const getAlumni = asyncErrorHandler(
  async (req: Request, res: Response, _next: NextFunction): Promise<void> => {
    const resultsPerPage = Number(req.query.limit) || 10;
    const totalAlumni = await User.countDocuments({ role: "alumni", isApproved: true });

    const apiFeature = new ApiFeatures(User.find({ role: "alumni", isApproved: true }), req.query)
      .search(["fullName", "designation", "batch"])
      .filter()
      .sort()
      .pagination(resultsPerPage);

    const alumni = await apiFeature.query;

    res.status(200).json({
      success: true,
      results: alumni.length,
      totalAlumni,
      alumni,
    });
  }
);
