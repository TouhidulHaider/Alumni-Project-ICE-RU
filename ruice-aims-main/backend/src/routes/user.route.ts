import express from "express";

import {
  deleteUser,
  getAllUser,
  getAlumni,
  getSingleUser,
  getUnapprovedUsers,
  getUserDetails,
  updatePassword,
  updateProfile,
  updateUser,
} from "../controllers/user.controller.js";
import { authorizeRoles, isAuthenticatedUser } from "../middlewares/auth.js";

const router = express.Router();

router.use(isAuthenticatedUser);

// Basic user routes
router.get("/alumni", getAlumni);
router.get("/profile", getUserDetails);
router.put("/profile/update", updateProfile);
router.put("/password/update", updatePassword);

// Admin-only routes
router.get("/", authorizeRoles("admin"), getAllUser);
router.get("/unapproved", authorizeRoles("admin"), getUnapprovedUsers);
router
  .route("/:id")
  .get(authorizeRoles("admin", "alumni", "student"), getSingleUser)
  .put(authorizeRoles("admin"), updateUser)
  .delete(authorizeRoles("admin"), deleteUser);

export default router;
