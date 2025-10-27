"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { use } from "react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

import { authFail, authStart, setUser } from "@/lib/redux/features/auth/authSlice";

const ApprovalAcceptPage = ({ params }: { params: Promise<{ token: string }> }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { token } = use(params);

  useEffect(() => {
    const acceptApproval = async () => {
      try {
        dispatch(authStart());
        const res = await axios.get<{
          message: string;
          user: {
            id: string;
            fullName: string;
            email: string;
            uniId: string;
            role: "alumni" | "student" | "user" | "admin";
          };
        }>(`${process.env.NEXT_PUBLIC_API_URL}/auth/approval/accept/${token}`, {
          withCredentials: true,
        });
        const { message, user } = res.data;

        dispatch(setUser(user));
        toast.success(message || "Approval accepted successfully.");
        router.replace(`/${user.role}/dashboard`);
      } catch (error) {
        let errorMessage = "Login failed. Please try again.";
        if (axios.isAxiosError(error) && error.response?.data) {
          const responseData = error.response.data as { message?: string };
          if (typeof responseData.message === "string") {
            errorMessage = responseData.message;
          }
        }
        dispatch(authFail(errorMessage));
        toast.error(errorMessage);
        router.replace("/login");
      }
    };

    if (token) void acceptApproval();
  }, [token, router]);

  return null;
};

export default ApprovalAcceptPage;
