import { z } from "zod";

export const loginSchema = z.object({
  uniIdOrEmail: z
    .string()
    .nonempty("Email or University ID is required")
    .min(3, "Full name must be at least 3 characters")
    .max(100, "Too long"),
  password: z
    .string()
    .nonempty("Password is required")
    .min(6, "Password must be at least 6 characters"),
  remember: z.boolean().optional(),
});

export const registerSchema = z.object({
  fullName: z
    .string()
    .nonempty("Full name is required")
    .min(3, "Full name must be at least 3 characters"),
  uniId: z
    .string()
    .nonempty("University ID is required")
    .regex(/^\d{2}[A-Za-z0-9]{3}77[A-Za-z0-9]{3}$/, "Invalid university ID format"),
  email: z.string().nonempty("Email is required").email("Invalid email address"),
  password: z
    .string()
    .nonempty("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
