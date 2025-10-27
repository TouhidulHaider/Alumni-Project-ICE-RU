"use client";

import React from "react";
import { useSelector } from "react-redux";

import type { RootState } from "@/lib/redux/store";

const Dashboard = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const role = user?.role.toLowerCase();

  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {role === "admin" && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Admin Panel</h2>
          <ul className="list-disc list-inside">
            <li>Manage users</li>
            <li>Approve registrations</li>
            <li>View site analytics</li>
          </ul>
        </section>
      )}

      {role === "student" && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Student Area</h2>
          <ul className="list-disc list-inside">
            <li>View upcoming events</li>
            <li>Connect with alumni</li>
            <li>Update personal profile</li>
          </ul>
        </section>
      )}

      {role === "alumni" && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Alumni Dashboard</h2>
          <ul className="list-disc list-inside">
            <li>Share your story</li>
            <li>Mentor current students</li>
            <li>Update professional info</li>
          </ul>
        </section>
      )}
    </div>
  );
};

export default Dashboard;
