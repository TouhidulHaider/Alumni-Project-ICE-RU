import { ShieldX, ArrowLeft } from "lucide-react";
import Link from "next/link";

const UnauthorizedPage = (): React.ReactNode => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="bg-white shadow-md rounded-2xl p-8 max-w-md w-full text-center">
        <div className="w-16 h-16 mb-6 mx-auto flex items-center justify-center bg-red-100 text-red-500 rounded-full">
          <ShieldX className="w-8 h-8" />
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">Unauthorized Access</h1>
        <p className="text-gray-600 mb-6">
          You don&apos;t have permission to view this page. Please log in with the appropriate
          account or contact support.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 transition"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
