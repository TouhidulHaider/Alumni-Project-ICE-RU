import { useSelector } from "react-redux";

import type { RootState } from "@/lib/redux/store";

export const useAuth = () => {
  const { user, loading } = useSelector((state: RootState) => state.auth);

  const isAuthenticated = !!user;

  const hasRole = (roles: string[]) => (user?.role ? roles.includes(user.role) : false);

  return { isAuthenticated, user, loading, hasRole };
};
