import { LogIn, UserPlus, Home, ShieldAlert } from "lucide-react";
import Link from "next/link";

const UnauthenticatedPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full text-center">
        <div className="mb-4 flex justify-center">
          <ShieldAlert className="w-12 h-12 text-blue-600" />
        </div>

        <h2 className="text-3xl font-bold text-gray-800 mb-2">You&apos;re not signed in</h2>
        <p className="text-gray-600 mb-6">
          To access this feature, please log in or create an account.
        </p>

        <div className="flex flex-col md:flex-row gap-3 mb-6 w-full">
          <Link
            href="/login"
            className="inline-flex w-full items-center justify-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
          >
            <LogIn className="w-4 h-4 mr-2" />
            Login
          </Link>

          <Link
            href="/register"
            className="inline-flex w-full items-center justify-center px-4 py-2 border border-gray-300 text-sm text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Register
          </Link>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center text-sm text-blue-600 hover:underline font-medium"
        >
          <Home className="w-4 h-4 mr-1" />
          Go back to Home
        </Link>
      </div>
    </div>
  );
};

export default UnauthenticatedPage;
