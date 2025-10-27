"use client";

import type { RootState } from "@/lib/redux/store";
import { redirect } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";

const AlumniBtn = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  return (
    <>
      {user ? (
        <button
          onClick={() => (window.location.href = "/alumni")}
          className="font-medium text-base text-[#175CD3] px-8 py-4 rounded-lg bg-white cursor-pointer mt-10"
        >
          Explore Alumni
        </button>
      ) : (
        <button
          onClick={() => (window.location.href = "/register")}
          className="font-medium text-base text-[#175CD3] px-8 py-4 rounded-lg bg-white cursor-pointer mt-10"
        >
          Join our community
        </button>
      )}
    </>
  );
};

export default AlumniBtn;
