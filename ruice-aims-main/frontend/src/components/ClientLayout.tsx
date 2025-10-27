"use client";

import { usePathname } from "next/navigation";

import { AUTH_ROUTES } from "@/constants";

import Header from "./layouts/Header";

const isAuthPage = (pathname: string) => {
  return (
    AUTH_ROUTES.some((route) => pathname.startsWith(route)) ||
    /^\/password\/reset\/[^\/]+$/.test(pathname)
  );
};

const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();

  return (
    <div className="relative">
      {!isAuthPage(pathname) && (
        <div className="container-fluid fixed z-50 top-8">
          <Header />
        </div>
      )}
      <main>{children}</main>
    </div>
  );
};

export default ClientLayout;
