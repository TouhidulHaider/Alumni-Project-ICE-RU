import { z } from "zod";

// Reusable icon schema
const iconSchema = z.object({
  public_id: z
    .string({ required_error: "Icon public_id is required" })
    .min(1, "Icon public_id cannot be empty"),
  url: z
    .string({ required_error: "Icon URL is required" })
    .refine((val) => /^https?:\/\/.+/.test(val) || val.startsWith("/"), {
      message: "Icon URL must be a valid URL or a relative path",
    }),
});

// Create FAQ schema
export const createFaqSchema = z.object({
  icon: iconSchema,
  question: z
    .string({ required_error: "Question is required" })
    .min(10, "Question must be at least 10 characters long"),
  answer: z
    .string({ required_error: "Answer is required" })
    .min(10, "Answer must be at least 10 characters long"),
});

export const updateFaqSchema = createFaqSchema.partial();

export type CreateFaqInput = z.infer<typeof createFaqSchema>;
export type UpdateFaqInput = z.infer<typeof updateFaqSchema>;
