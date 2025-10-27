"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { z } from "zod";

import { authFail, authStart, authSuccess, setUser } from "@/lib/redux/features/auth/authSlice";
import type { AppDispatch } from "@/lib/redux/store";

const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

const ResetPassword = (): React.ReactNode => {
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const token = params.token as string;

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordValues) => {
    if (!token) {
      toast.error("Invalid or missing token.");
      return;
    }

    try {
      dispatch(authStart());
      const res = await axios.post<{
        message: string;
        user: {
          id: string;
          fullName: string;
          email: string;
          uniId: string;
          role: "alumni" | "student" | "user" | "admin";
        };
      }>(`${process.env.NEXT_PUBLIC_API_URL}/auth/password/reset/${token}`, {
        newPassword: data.password,
        confirmPassword: data.confirmPassword,
      });
      const { message, user } = res.data;

      toast.success(message || "Password reset successful!");
      dispatch(authSuccess(user));
      router.push("/login");
    } catch (error) {
      let errorMessage = "Login failed. Please try again.";
      if (axios.isAxiosError(error) && error.response?.data) {
        const responseData = error.response.data as { message?: string };
        if (typeof responseData.message === "string") {
          errorMessage = responseData.message;
        }
      }
      toast.error(errorMessage);
      dispatch(authFail(errorMessage));
    }
  };

  return (
    <section className="flex items-center justify-center min-h-screen px-4 bg-gray-50">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg px-10 py-12">
        {/* Logo */}
        <div className="text-center mb-10">
          <h1>
            <Link href="/" className="text-[#175CD3] text-3xl font-semibold leading-[28px]">
              RUICEAA
            </Link>
          </h1>
          <p className="text-sm font-medium text-[#13263C] -mt-1.5">Reunite. Relive. Reimagine.</p>
        </div>

        {/* Form */}
        <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate>
          <p className="text-sm text-gray-600 text-center mb-6">
            Enter a new password to reset your account.
          </p>

          {/* New Password */}
          <div className="mb-5 relative">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
              placeholder="New password"
              className={`w-full px-4 py-3 pr-10 border rounded-lg focus:outline-none ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-5 relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              {...register("confirmPassword")}
              placeholder="Confirm password"
              className={`w-full px-4 py-3 pr-10 border rounded-lg focus:outline-none ${
                errors.confirmPassword ? "border-red-500" : "border-gray-300"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              tabIndex={-1}
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#175CD3] hover:bg-[#144db3] text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
          >
            {isSubmitting ? "Resetting..." : "Reset Password"}
          </button>
        </form>

        <div className="text-center mt-6 text-sm">
          <p>
            Back to{" "}
            <Link href="/login" className="text-blue-500 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;
