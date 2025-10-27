"use client";

import Link from "next/link";
import { AlertCircle, ArrowLeft, Home } from "lucide-react";
import React from "react";

const NotFoundPage = () => {
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-red-100 text-red-600 rounded-full p-3">
            <AlertCircle className="w-8 h-8" />
          </div>
        </div>

        <h1 className="text-5xl font-extrabold text-red-500 mb-2">404</h1>
        <h2 className="text-xl font-semibold text-gray-800 mb-3">Page Not Found</h2>
        <p className="text-gray-600 mb-6">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center px-5 py-2 text-sm font-medium border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </button>

          <Link
            href="/"
            className="inline-flex items-center px-5 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
