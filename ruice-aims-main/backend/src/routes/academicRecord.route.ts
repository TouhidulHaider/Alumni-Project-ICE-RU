import express from "express";

import {
  createAcademicRecord,
  deleteAcademicRecord,
  getAcademicRecord,
  updateAcademicRecord,
} from "../controllers/academicRecord.controller.js";
import { authorizeRoles, isAuthenticatedUser } from "../middlewares/auth.js";

const router = express.Router();

// Only admins can manage the dataset
router.post("/", isAuthenticatedUser, authorizeRoles("admin"), createAcademicRecord);
router.get("/", isAuthenticatedUser, authorizeRoles("admin"), getAcademicRecord);

router.put("/", isAuthenticatedUser, authorizeRoles("admin"), updateAcademicRecord);
router.delete("/", isAuthenticatedUser, authorizeRoles("admin"), deleteAcademicRecord);

export default router;
