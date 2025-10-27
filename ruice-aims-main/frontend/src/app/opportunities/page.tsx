// app/[role]/dashboard/opportunities/page.tsx
import React from "react";
import RoleGuard from "@/lib/hoc/roleGuard";
import JobCard from "@/components/cards/JobCard";
import type { JobType } from "@/components/cards/JobCard";

const OpportunitiesPage = async () => {
  let jobs: JobType[] = [];

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/jobs`, {
      cache: "no-store",
      headers: {
        withCredentials: "true",
      },
    });

    if (res.ok) {
      const data = await res.json();
      jobs = data.jobs || [];
      console.log(data);
    }
  } catch (error) {
    console.error("Failed to fetch jobs", error);
  }

  return (
    <main className="pt-40 max-w-6xl mx-auto px-4">
      <h1 className="text-4xl font-bold text-[#13263C] mb-10">Job Opportunities</h1>

      {jobs.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No job opportunities available.</p>
      ) : (
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job._id} {...job} />
          ))}
        </div>
      )}
    </main>
  );
};

const ProtectedOpportunitiesPage = (): React.ReactNode => {
  return (
    <RoleGuard allowedRoles={["admin", "alumni", "student"]}>
      <OpportunitiesPage />
    </RoleGuard>
  );
};

export default ProtectedOpportunitiesPage;
