"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

import { registerUser, verifyUserOtp } from "@/lib/redux/features/auth/authThunks";
import type { AppDispatch, RootState } from "@/lib/redux/store";
import { registerSchema } from "@/schemas/auth";
import type { RegisterFormValues } from "@/schemas/auth";

import Loading from "../loading";

const Register = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const error = useSelector((state: RootState) => state.auth.error);
  const status = useSelector((state: RootState) => state.auth.status);

  const [showPassword, setShowPassword] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(600);
  const [emailToVerify, setEmailToVerify] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  useEffect(() => {
    if (!showOtpModal) return;
    if (countdown === 0) {
      toast.error("OTP expired. Please try registering again.");
      setShowOtpModal(false);
      return;
    }
    const timer = setInterval(() => setCountdown((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [showOtpModal, countdown]);

  useEffect(() => {
    if (showOtpModal) {
      const first = document.getElementById("otp-0");
      if (first) first.focus();
    }
  }, [showOtpModal]);

  const onSubmit = useCallback(
    async (data: RegisterFormValues) => {
      const res = await dispatch(registerUser(data));
      if (res) {
        toast.success(res.message);
        if (res.isApprovalNeeded) {
          return router.push("/login");
        }
        setEmailToVerify(data.email);
        setShowOtpModal(true);
        setCountdown(600);
      }
    },
    [dispatch, router],
  );

  const verifyOtp = useCallback(async () => {
    if (otp.length !== 6) {
      toast.error("OTP must be 6 digits");
      return;
    }

    const user = await dispatch(verifyUserOtp(emailToVerify, otp));
    if (user) {
      toast.success("Email verified successfully");
      setShowOtpModal(false);
      router.push(`/${user.role}/dashboard`);
    }
  }, [dispatch, emailToVerify, otp, router]);

  return (
    <>
      {status === "loading" && <Loading />}
      <section className="flex items-center justify-center min-h-screen px-4 bg-gray-50">
        <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg px-10 py-12">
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

          {/* Form */}
          <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate>
            {/* Full Name */}
            <div className="mb-5">
              <input
                type="text"
                {...register("fullName")}
                placeholder="Full name"
                className={`w-full rounded-[10px] border border-[rgba(0,0,0,0.12)] py-3 px-4 bg-[#F5F5F5] focus:outline-none placeholder:text-[#7E8299] ${
                  errors.fullName ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
              )}
            </div>

            {/* University ID */}
            <div className="mb-5">
              <input
                type="text"
                {...register("uniId")}
                placeholder="University ID (e.g. 20xxx77xxx)"
                className={`w-full rounded-[10px] border border-[rgba(0,0,0,0.12)] py-3 px-4 bg-[#F5F5F5] focus:outline-none placeholder:text-[#7E8299] ${
                  errors.uniId ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.uniId && <p className="text-red-500 text-sm mt-1">{errors.uniId.message}</p>}
            </div>

            {/* Email */}
            <div className="mb-5">
              <input
                type="email"
                {...register("email")}
                placeholder="Email address"
                className={`w-full rounded-[10px] border border-[rgba(0,0,0,0.12)] py-3 px-4 bg-[#F5F5F5] focus:outline-none placeholder:text-[#7E8299] ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div className="mb-5 relative">
              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                placeholder="Password"
                className={`w-full rounded-[10px] border border-[rgba(0,0,0,0.12)] py-3 px-4 bg-[#F5F5F5] focus:outline-none placeholder:text-[#7E8299] pr-10 ${
                  errors.password ? "border-red-500" : "border-gray-300"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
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

            {/* Error Display */}
            {error && (
              <div className="mb-4 text-center text-red-500 font-medium text-sm">{error}</div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-[#175CD3] border border-[#9C9FA6] rounded-[10px] font-['Arial'] font-bold text-base leading-[140%] tracking-[0%] text-white cursor-pointer"
              disabled={status === "loading"}
            >
              Sign up
            </button>
          </form>

          {/* Login Redirect */}
          <div className="text-center mt-5 text-sm font-semibold leading-[140%] tracking-[0%] text-[#7E8299]">
            <p className="text-[#13263C]">
              Already have an account?{" "}
              <Link href="/login" className="text-[#175CD3] hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>

        {/* OTP Modal */}
        {showOtpModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-xl p-6 w-full max-w-sm mx-auto shadow-xl">
              <h2 className="text-xl font-semibold text-center text-[#175CD3]">
                Verify Your Email
              </h2>
              <p className="text-center text-sm text-gray-600 mt-1">
                Enter the 6-digit OTP sent to your university email.
              </p>

              <div className="flex justify-center gap-2 mt-4">
                {Array.from({ length: 6 }).map((_, index) => (
                  <input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    className="w-12 h-12 text-center text-xl border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#175CD3]"
                    value={otp[index] || ""}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/, "");
                      if (!val) return;
                      const newOtp = otp.split("");
                      newOtp[index] = val;
                      setOtp(newOtp.join(""));
                      const next = document.getElementById(`otp-${index + 1}`);
                      if (next) (next as HTMLInputElement).focus();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace") {
                        const newOtp = otp.split("");
                        newOtp[index] = "";
                        setOtp(newOtp.join(""));
                        if (index > 0) {
                          const prev = document.getElementById(`otp-${index - 1}`);
                          if (prev) (prev as HTMLInputElement).focus();
                        }
                      }
                    }}
                    id={`otp-${index}`}
                  />
                ))}
              </div>

              <p className="text-center text-sm text-gray-500 mt-2">
                OTP expires in{" "}
                <span className="text-red-600 font-medium">
                  {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, "0")}
                </span>
              </p>

              <button
                onClick={() => void verifyOtp()}
                className="mt-4 w-full bg-[#175CD3] hover:bg-[#144db3] text-white py-2 rounded-lg font-semibold transition"
              >
                Verify OTP
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default Register;
