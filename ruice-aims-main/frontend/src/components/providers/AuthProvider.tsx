"use client";

import axios from "axios";
import { useEffect } from "react";
import type { ReactNode } from "react";
import { useDispatch } from "react-redux";

import { clearAuth, setUser } from "@/lib/redux/features/auth/authSlice";
import type { AppDispatch } from "@/lib/redux/store";
import type { VerifyTokenResponseType } from "@/types/response";

const AuthProvider = ({ children }: { children: ReactNode }): ReactNode => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const verifyToken = async (): Promise<void> => {
      try {
        const res = await axios.get<VerifyTokenResponseType>(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
          {
            withCredentials: true,
          },
        );

        const user = res.data.user;

        dispatch(setUser(user));
      } catch (error) {
        dispatch(clearAuth());
      }
    };

    void verifyToken();
  }, [dispatch]);

  return <>{children}</>;
};

export default AuthProvider;
