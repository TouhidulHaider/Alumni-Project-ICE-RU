"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import Loading from "@/app/loading";
import { useAuth } from "@/hooks/useAuth";

type RoleGuardProps = {
  allowedRoles: string[];
  children: React.ReactNode;
};

const RoleGuard = ({ allowedRoles, children }: RoleGuardProps): React.ReactNode => {
  const router = useRouter();
  const { isAuthenticated, loading, hasRole } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.replace("/unauthenticated");
      } else if (!hasRole(allowedRoles)) {
        router.replace("/unauthorized");
      }
    }
  }, [loading, isAuthenticated, hasRole, allowedRoles, router]);

  if (loading || !isAuthenticated || !hasRole(allowedRoles)) {
    return <Loading />;
  }

  return <>{children}</>;
};

export default RoleGuard;
