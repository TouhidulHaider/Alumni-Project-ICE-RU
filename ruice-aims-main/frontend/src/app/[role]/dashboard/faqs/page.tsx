import FaqClient from "@/components/dashboard/faqs/FaqsClient";
import RoleGuard from "@/lib/hoc/roleGuard";

const FaqsPage = () => {
  return <FaqClient />;
};

const ProtectedAdminPage = (): React.ReactNode => {
  return (
    <RoleGuard allowedRoles={["admin", "alumni", "student"]}>
      <FaqsPage />
    </RoleGuard>
  );
};

export default ProtectedAdminPage;
