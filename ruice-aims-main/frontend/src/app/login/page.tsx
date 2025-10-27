"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { loginUser } from "@/lib/redux/features/auth/authThunks";
import type { AppDispatch, RootState } from "@/lib/redux/store";
import { loginSchema } from "@/schemas/auth";
import type { LoginFormValues } from "@/schemas/auth";

import Loading from "../loading";

const Login = (): ReactNode => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { user, status, error } = useSelector((state: RootState) => state.auth);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = useCallback(
    async (data: LoginFormValues) => {
      const user = await dispatch(loginUser(data));
      if (user) {
        router.push("/");
      }
    },
    [dispatch, router],
  );

  if (user) {
    return redirect("/");
  }

  return (
    <>
      {status === "loading" ? (
        <Loading />
      ) : (
        <section className="flex items-center justify-center min-h-screen px-4 bg-gray-50">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg px-[60px] py-10">
            {/* Logo */}
            <div className="text-center mb-10">
              <h1>
                <Link
                  href="/"
                  className="text-[#175CD3] text-[28px] font-normal leading-[40px] tracking-[2%] font-['Arbutus_Slab']"
                >
                  RUICEAA
                </Link>
              </h1>
              <p className="font-medium text-[11px] leading-[100%] tracking-[0%] text-[#13263C] -mt-1.5">
                Reunite. Relive. Reimagine.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate>
              <div className="mb-6">
                <input
                  type="text"
                  {...register("uniIdOrEmail")}
                  placeholder="Enter your email or student ID"
                  className={`w-full rounded-[10px] border py-3 px-4 bg-[#F5F5F5] focus:outline-none placeholder:text-[#7E8299] ${
                    errors.uniIdOrEmail ? "border-red-500" : "border-[rgba(0,0,0,0.12)]"
                  }`}
                />
                {errors.uniIdOrEmail && (
                  <p className="text-red-500 text-sm mt-1">{errors.uniIdOrEmail.message}</p>
                )}
              </div>

              <div className="mb-3 relative">
                <input
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                  placeholder="Enter your password"
                  className={`w-full rounded-[10px] border py-3 px-4 bg-[#F5F5F5] focus:outline-none placeholder:text-[#7E8299] pr-10 ${
                    errors.password ? "border-red-500" : "border-[rgba(0,0,0,0.12)]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  tabIndex={-1}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                )}
              </div>

              {/* Forgot Password */}
              <div className="flex justify-end items-center mb-4 text-sm">
                <Link
                  href="/password/forgot"
                  className="font-['Inter'] font-semibold text-sm leading-[140%] tracking-[0%] text-[#7E8299] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              {error && (
                <div className="mb-4 text-center text-red-500 font-medium text-sm">{error}</div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-[#175CD3] border border-[#9C9FA6] rounded-[10px] font-['Arial'] font-bold text-base leading-[140%] tracking-[0%] text-white cursor-pointer"
              >
                Log In
              </button>
            </form>

            {/* Register Footer */}
            <div className="text-center mt-5 text-sm font-semibold leading-[140%] tracking-[0%] text-[#7E8299]">
              <p className="text-[#13263C]">
                Don&apos;t have an account?{" "}
                <Link href="/register" className="text-[#175CD3] hover:underline">
                  Join community
                </Link>
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default Login;
