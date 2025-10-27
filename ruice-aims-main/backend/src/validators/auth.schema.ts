import { z } from "zod";

import { experiencesSchema, socialLinksSchema } from "./user.schema.js";

const uniIdRegex = /^\d{5}77\d{3}$/;
const uniEmailRegex = /^s\d{5}77\d{3}@ru\.ac\.bd$/;

export const registerSchema = z.object({
  fullName: z
    .string({ required_error: "Full name is required" })
    .min(3, "Full name must be at least 3 characters")
    .max(100, "Full name must be at most 100 characters"),

  uniId: z
    .string({ required_error: "University ID is required" })
    .regex(uniIdRegex, "Invalid University ID."),

  email: z
    .string({ required_error: "Email is required" })
    .refine((email) => uniEmailRegex.test(email) || z.string().email().safeParse(email).success, {
      message: "Invalid email format. Must be a valid university email or a standard email.",
    }),

  password: z
    .string({ required_error: "Password is required" })
    .min(6, "Password must be at least 6 characters long"),
  // .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  // .regex(/\d/, "Password must contain at least one number")
  // .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),

  phoneNo: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Phone number must be in E.164 format (e.g., +8801234567890)")
    .optional(),

  session: z
    .string()
    .regex(/^\d{4}-\d{4}$/, "Session must be in format YYYY-YYYY")
    .optional(),

  graduationYear: z
    .number()
    .int("Graduation year must be an integer")
    .min(2000, "Graduation year must be no earlier than 2000")
    .max(
      new Date().getFullYear() + 2,
      `Graduation year cannot be beyond ${new Date().getFullYear() + 10}`
    )
    .optional(),

  batchNo: z
    .number()
    .int("Batch number must be an integer")
    .min(1, "Batch number must be at least 1")
    .max(100, "Batch number must be 100 or less") // More flexible batch size
    .optional(),

  professions: z.array(experiencesSchema).optional(),

  socialLinks: socialLinksSchema.optional(),
});

export const loginSchema = z.object({
  uniIdOrEmail: z.string({ required_error: "Email or University ID is required" }).refine(
    (val) => {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      const isUniId = /^\d{5}77\d{3}$/.test(val);
      return isEmail || isUniId;
    },
    {
      message: "Enter a valid university ID or email address",
    }
  ),
  password: z
    .string({ required_error: "Password is required" })
    .min(6, "Password must be at least 6 characters"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});

export const resetPasswordParamsSchema = z.object({
  token: z.string({ required_error: "Invalid or expired token" }).min(1, "Reset token is required"),
});

export const resetPasswordBodySchema = z
  .object({
    newPassword: z
      .string({ required_error: "New password is required" })
      .min(6, "Password must be at least 6 characters long")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/\d/, "Password must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
    confirmPassword: z.string().min(1, "Confirm password is required"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
  });
