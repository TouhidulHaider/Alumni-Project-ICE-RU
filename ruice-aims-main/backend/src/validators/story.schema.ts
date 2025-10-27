import { z } from "zod";
import { StatusEnum } from "../types/story.types.js";

export const avatarSchema = z.object({
  public_id: z.string().min(1, "Avatar public_id is required"),
  url: z.string().url("Invalid avatar URL"),
});

export const createStorySchema = z.object({
  story: z.string().min(10, "Story must be at least 10 characters"),
});

export const updateStorySchema = z.object({
  story: z.string().min(10).optional(),
  status: z.nativeEnum(StatusEnum).optional(),
});
