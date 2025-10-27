import { z } from "zod";

const experienceSchema = z.object({
  companyName: z.string().min(1),
  designation: z.string().min(1),
  startDate: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date"),
  endDate: z.string().optional().or(z.literal("")),
  description: z.string().max(500).optional(),
  isCurrent: z.boolean().optional(),
});

export const profileSchema = z.object({
  fullName: z.string().min(3).max(100),
  bio: z.string().max(500).optional(),
  phoneNo: z.string().optional(),
  graduationYear: z
    .number()
    .min(2000)
    .max(new Date().getFullYear() + 10)
    .optional(),
  batchNo: z.number().min(1).max(999).optional(),
  session: z.string().optional(),
  socialLinks: z
    .object({
      linkedin: z.string().url().optional().or(z.literal("")),
      github: z.string().url().optional().or(z.literal("")),
      twitter: z.string().url().optional().or(z.literal("")),
      facebook: z.string().url().optional().or(z.literal("")),
      whatsapp: z.string().optional().or(z.literal("")),
      portfolio: z.string().url().optional().or(z.literal("")),
    })
    .optional(),
  experiences: z.array(experienceSchema).optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
