import { z } from "zod";

const baseJobSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(200, "Title too long"),
  company: z
    .string()
    .min(2, "Company name must be at least 2 characters")
    .max(100, "Company name too long"),
  location: z
    .string()
    .min(3, "Location must be at least 3 characters")
    .max(100, "Location too long"),
  category: z
    .string()
    .min(2, "Category must be at least 2 characters")
    .max(50, "Category too long"),
  applicationDeadline: z
    .string()
    .transform((val) => new Date(val))
    .refine((date) => date > new Date(), {
      message: "Application deadline must be in the future",
    }),
  shortDescription: z
    .string()
    .min(10, "Short description must be at least 10 characters")
    .max(500, "Short description too long"),
  longDescription: z
    .string()
    .min(50, "Long description must be at least 50 characters")
    .max(5000, "Long description too long"),
  featureImage: z.string().url("Invalid image URL").optional(),
  applyLink: z.string().url("Invalid apply link URL"),
});

export const jobSchema = baseJobSchema;
export const updateJobSchema = baseJobSchema.partial();

export type CreateJobInput = z.infer<typeof jobSchema>;
export type UpdateJobInput = z.infer<typeof updateJobSchema>;
