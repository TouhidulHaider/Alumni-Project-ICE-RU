"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

import { useAuth } from "@/hooks/useAuth";
import { logoutUser } from "@/lib/redux/features/auth/authThunks";
import type { AppDispatch } from "@/lib/redux/store";

const LoginLogoutBtn = () => {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated, user } = useAuth();

  const isDashboardRoute = pathname.includes("/dashboard");

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser());
      toast.success("Logged out successfully");
      router.push("/");
    } catch {
      toast.error("Logout failed. Please try again.");
    }
  };

  if (isAuthenticated) {
    return (
      <div className="flex flex-col gap-3">
        {!isDashboardRoute && (
          <button
            onClick={() => router.push(`/${user?.role}/dashboard/profile`)}
            className="px-5 py-2 text-sm font-semibold text-white border border-white/20 rounded-full hover:bg-white hover:text-[#175CD3] transition"
          >
            Dashboard
          </button>
        )}
        <button
          onClick={handleLogout}
          className="px-5 py-2 text-sm font-semibold text-white bg-red-500 rounded-full hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="px-5 py-2 text-sm font-semibold text-white bg-[#175CD3] rounded-full hover:bg-blue-700 transition"
    >
      Login
    </Link>
  );
};

export default LoginLogoutBtn;
