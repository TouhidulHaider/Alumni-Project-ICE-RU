import express from "express";

import {
  acceptApproval,
  authenticateUser,
  forgotPassword,
  login,
  logout,
  register,
  resetPassword,
  sendApprovalLink,
  verifyOtp,
} from "../controllers/auth.controller.js";
import { authorizeRoles, isAuthenticatedUser } from "../middlewares/auth.js";

const router = express.Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").post(isAuthenticatedUser, logout);
router.route("/password/forgot").post(forgotPassword);
router.route("/password/reset/:token").post(resetPassword);

router.route("/verify-otp").post(verifyOtp);
router.route("/approval/accept/:token").get(acceptApproval);

router.use(isAuthenticatedUser);

router.route("/me").get(authenticateUser);

router.route("/:uniId/send-approval-link").post(authorizeRoles("admin"), sendApprovalLink);

export default router;
