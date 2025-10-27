import express from "express";
import {
  createStory,
  getAllStories,
  getApprovedStories,
  getStoryById,
  updateStory,
  deleteStory,
  getMyStories,
} from "../controllers/story.controller.js";
import { authorizeRoles, isAuthenticatedUser } from "../middlewares/auth.js";

const router = express.Router();

// ✅ Public routes
router.get("/approved", getApprovedStories);

// ✅ Specific route MUST come before dynamic ones
router.get("/my", isAuthenticatedUser, authorizeRoles("alumni"), getMyStories);

// ✅ Dynamic ID route
router.get("/:id", getStoryById);

// ✅ Auth-protected routes
router.use(isAuthenticatedUser);

router.post("/", authorizeRoles("alumni"), createStory);
router.put("/:id", authorizeRoles("alumni", "admin"), updateStory);
router.delete("/:id", authorizeRoles("admin", "alumni"), deleteStory);
router.get("/", authorizeRoles("admin"), getAllStories);

export default router;
