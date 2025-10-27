// routes/job.route.ts
import { Router } from "express";

import {
  createJob,
  deleteJob,
  getAllJobs,
  getJobById,
  updateJob,
} from "../controllers/job.controller.js";
import { authorizeRoles, isAuthenticatedUser } from "../middlewares/auth.js";

const router = Router();

router.use(isAuthenticatedUser);

router
  .route("/")
  .post(authorizeRoles("alumni"), createJob)
  .get(authorizeRoles("student", "alumni", "admin"), getAllJobs);
router
  .route("/:id")
  .get(authorizeRoles("admin", "alumni", "student"), getJobById)
  .put(updateJob)
  .delete(authorizeRoles("admin", "alumni"), deleteJob);

export default router;
