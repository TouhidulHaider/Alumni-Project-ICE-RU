import { z } from "zod";

export const createEventSchema = z.object({
  title: z.string().min(3),
  location: z.string(),
  shortDescription: z.string().min(10),
  longDescription: z.string().min(20),
  eventStartDate: z.coerce.date(),
  eventEndDate: z.coerce.date(),
  featureImage: z.string().url().optional(),
  applyLink: z
    .string()
    .url({ message: "Invalid URL format" })
    .optional()
    .or(z.literal("").transform(() => undefined)),
});

export const updateEventSchema = createEventSchema.partial();
