"use client";

import { useRouter } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";

import type { RootState } from "@/lib/redux/store";

const JoinNowBtn = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  return (
    <>
      {!user && (
        <button
          onClick={() => router.push("/register")}
          className="bg-gradient-to-r from-[#1345B7] to-[#1857E7] py-4 px-8 font-semibold text-[#F2F2F2] text-lg rounded-4xl cursor-pointer"
        >
          Join now
        </button>
      )}
    </>
  );
};

export default JoinNowBtn;
