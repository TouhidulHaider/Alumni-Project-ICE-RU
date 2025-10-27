import { Request, Response } from "express";
import Story from "../models/story.model.js";
import { StatusEnum } from "../types/story.types.js";
import { asyncErrorHandler } from "../middlewares/asyncErrorHandler.js";
import { ApiError } from "../utils/apiError.js";
import { createStorySchema, updateStorySchema } from "../validators/story.schema.js";
import logger from "../utils/logger.js";

// @desc Create a story
export const createStory = asyncErrorHandler(async (req: Request, res: Response) => {
  const userId = req.user._id;

  const validated = createStorySchema.parse(req.body);

  let story = await Story.create({
    ...validated,
    user: userId,
    status: StatusEnum.PENDING,
  });

  // 🔥 Populate user before sending response
  story = await story.populate("user", "fullName batchNo avatar designation");

  res.status(201).json({
    success: true,
    message: "Story created successfully.",
    story,
  });
});

// @desc    Get all approved stories (for public display)
export const getApprovedStories = asyncErrorHandler(async (req: Request, res: Response) => {
  const stories = await Story.find({ status: StatusEnum.APPROVED })
    .populate("user", "fullName batchNo avatar designation")
    .sort({ createdAt: -1 });
  res.status(200).json({ success: true, stories });
});

// @desc    Get all stories (admin only)
export const getAllStories = asyncErrorHandler(async (req: Request, res: Response) => {
  const totalStories = await Story.countDocuments();
  const stories = await Story.find().populate("user").sort({ createdAt: -1 });
  res.status(200).json({ success: true, totalStories, stories });
});

// @desc    Get single story
export const getStoryById = asyncErrorHandler(async (req: Request, res: Response) => {
  const story = await Story.findById(req.params.id);
  if (!story) throw new ApiError(404, "Story not found");
  res.status(200).json({ success: true, story });
});

// @desc Update a story
export const updateStory = asyncErrorHandler(async (req: Request, res: Response) => {
  const story = await Story.findById(req.params.id);
  if (!story) throw new ApiError(404, "Story not found");

  if (story.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    throw new ApiError(403, "Unauthorized");
  }

  const validated = updateStorySchema.parse(req.body);

  Object.assign(story, validated);
  const updated = await story.save();

  // 🔥 Populate user before sending back updated story
  const populatedStory = await updated.populate("user", "fullName avatar batchNo designation");

  res.status(200).json({ success: true, story: populatedStory });
});

// @desc    Delete story (admin or owner)
export const deleteStory = asyncErrorHandler(async (req: Request, res: Response) => {
  const story = await Story.findById(req.params.id);
  if (!story) throw new ApiError(404, "Story not found");

  // Only owner or admin can delete
  if (story.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    throw new ApiError(403, "Unauthorized");
  }

  await story.deleteOne();
  res.status(200).json({ success: true, message: "Story deleted successfully" });
});

// @desc    Get stories created by the logged-in user
export const getMyStories = asyncErrorHandler(async (req: Request, res: Response) => {
  const userId = req.user._id;

  const stories = await Story.find({ user: userId })
    .sort({ createdAt: -1 })
    .populate("user", "fullName avatar batchNo designation");

  res.status(200).json({
    success: true,
    total: stories.length,
    stories,
  });
});
