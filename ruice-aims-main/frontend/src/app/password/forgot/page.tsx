"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { z } from "zod";

const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid university email"),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

const ForgotPassword = (): ReactNode => {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordValues) => {
    setServerError(null);
    try {
      const res = await axios.post<{ message: string }>(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/password/forgot`,
        data,
      );
      router.push("/login");
    } catch (error) {
      let errorMessage = "Password reset failed. Please try again.";
      if (axios.isAxiosError(error) && error.response?.data) {
        const responseData = error.response.data as { message?: string };
        if (typeof responseData.message === "string") {
          errorMessage = responseData.message;
        }
      }
      setServerError(errorMessage);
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

        {/* Forgot Password Form */}
        <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate>
          <h2 className="text-2xl font-semibold text-center mb-4">Forgot Password?</h2>
          <p className="text-sm text-gray-600 text-center mb-6">
            No worries, we&apos;ll help you reset your password.
          </p>

          <div className="mb-5">
            <input
              type="email"
              {...register("email")}
              placeholder="University email"
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                errors.email || serverError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            {!errors.email && serverError && (
              <p className="text-red-500 text-sm mt-1">{serverError}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#175CD3] hover:bg-[#144db3] text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Reset Password"}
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

export default ForgotPassword;
