import type { Metadata } from "next";
import type { ReactNode } from "react";

import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import RoleGuard from "@/lib/hoc/roleGuard";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Dashboard Layout",
};

type DashboardLayoutProps = {
  children: ReactNode;
  params: { role: "student" | "alumni" | "admin" };
};

const DashboardLayout = async ({ children, params }: DashboardLayoutProps) => {
  const { role } = params;
  return (
    <RoleGuard allowedRoles={[role]}>
      <div className="h-screen flex">
        <DashboardSidebar role={role} />
        <main className="flex-1 overflow-y-scroll">{children}</main>
      </div>
    </RoleGuard>
  );
};

export default DashboardLayout;
