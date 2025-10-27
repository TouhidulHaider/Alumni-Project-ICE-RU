"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { sidebarItems } from "@/constants/sidebarItems";
import LoginLogoutBtn from "../buttons/LoginLogoutBtn";

type SidebarProps = {
  role: "student" | "alumni" | "admin";
};

const DashboardSidebar = ({ role }: SidebarProps) => {
  const pathname = usePathname();
  const links = sidebarItems[role] || [];

  return (
    <aside className="hidden w-64 h-screen bg-white border-r shadow-md md:flex flex-col justify-between px-4 py-6">
      {/* Top */}
      <div>
        <h2 className="text-lg font-semibold uppercase text-gray-700 border-b pb-3 mb-6 tracking-wide">
          {role} Panel
        </h2>

        <nav className="space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white font-semibold shadow-sm"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom */}
      <div className="pt-6 border-t mt-6">
        <LoginLogoutBtn />
      </div>
    </aside>
  );
};

export default DashboardSidebar;
