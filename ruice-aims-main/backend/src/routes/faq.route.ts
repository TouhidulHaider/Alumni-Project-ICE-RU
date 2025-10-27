import express from "express";

import {
  createFaq,
  deleteFaq,
  getAllFaqs,
  getFaqById,
  updateFaq,
} from "../controllers/faq.controller.js";
import { authorizeRoles, isAuthenticatedUser } from "../middlewares/auth.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

router
  .route("/")
  .post(isAuthenticatedUser, authorizeRoles("admin"), upload.single("icon"), createFaq)
  .get(getAllFaqs);
router
  .route("/:id")
  .get(isAuthenticatedUser, authorizeRoles("admin"), getFaqById)
  .put(isAuthenticatedUser, authorizeRoles("admin"), updateFaq)
  .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteFaq);

export default router;
