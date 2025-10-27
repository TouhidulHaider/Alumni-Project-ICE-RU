import { z } from "zod";

export const experiencesSchema = z.object({
  company: z.string().trim().min(1),
  position: z.string().trim().min(1),
  location: z.string().trim().optional(),
  description: z.string().trim().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  isCurrent: z.boolean().optional(),
});

export const socialLinksSchema = z.object({
  github: z
    .string()
    .trim()
    .url()
    .regex(/^https?:\/\/(www\.)?github\.com\/[a-zA-Z0-9_-]+\/?$/, "Invalid GitHub URL")
    .optional(),
  linkedin: z
    .string()
    .trim()
    .url()
    .regex(/^https?:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+\/?$/, "Invalid LinkedIn URL")
    .optional(),
  facebook: z
    .string()
    .trim()
    .url()
    .regex(/^https?:\/\/(www\.)?facebook\.com\/[a-zA-Z0-9._-]+\/?$/, "Invalid Facebook URL")
    .optional(),
  whatsapp: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{1,14}$/, "Invalid WhatsApp number")
    .optional(),
  portfolio: z.string().trim().url().optional(),
});
