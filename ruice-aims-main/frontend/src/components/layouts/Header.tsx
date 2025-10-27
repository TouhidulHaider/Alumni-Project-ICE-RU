"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import { UserCircle2 } from "lucide-react";
import Image from "next/image";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/redux/store";

import Navbar from "./Navbar";
import LoginLogoutBtn from "../buttons/LoginLogoutBtn";

const Header = (): ReactNode => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user } = useSelector((state: RootState) => state.auth);

  const toggleDropdown = () => setDropdownOpen((prev) => !prev);
  const closeDropdown = () => setDropdownOpen(false);

  return (
    <header className="w-full sticky top-6 left-0 px-5 py-3 z-50 bg-black/30 backdrop-blur-md border border-white/20 rounded-xl shadow-md flex items-center justify-between">
      {/* Logo */}
      <div className="space-y-0.5">
        <Link href="/">
          <h1 className="text-white text-2xl md:text-3xl font-medium leading-none">RUICEAA</h1>
          <p className="text-xs text-white font-medium tracking-tight -mt-1">
            Reunite. Relive. Reimagine.
          </p>
        </Link>
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Right Section */}
      <div className="relative flex-shrink-0">
        {user ? (
          <>
            <button
              onClick={toggleDropdown}
              className="flex items-center text-white focus:outline-none"
              aria-label="User menu"
            >
              {user?.avatar?.url ? (
                <Image
                  src={user.avatar.url}
                  height={28}
                  width={28}
                  alt="Profile Image"
                  className="rounded-full"
                />
              ) : (
                <UserCircle2 size={28} className="hover:text-gray-200 transition" />
              )}
            </button>

            {dropdownOpen && (
              <div
                className="absolute right-0 mt-6 px-6 py-3 bg-black/40 rounded-md shadow-lg z-50 min-w-[12rem] w-max"
                onMouseLeave={closeDropdown}
              >
                <div className="py-2 px-4 border-b">
                  <p className="text-sm font-medium text-white whitespace-nowrap">
                    Hello, {user.fullName}
                  </p>
                </div>
                <div className="py-2">
                  <LoginLogoutBtn />
                </div>
              </div>
            )}
          </>
        ) : (
          <LoginLogoutBtn />
        )}
      </div>
    </header>
  );
};

export default Header;
