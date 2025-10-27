"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Search, List, Grid, Calendar, Badge } from "lucide-react";
import RoleGuard from "@/lib/hoc/roleGuard";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type Alumni = {
  _id?: string;
  fullName: string;
  session: string;
  avatar?: {
    public_id: string;
    url: string;
  };
  industry?: string;
};

const AlumniDirectoryPage = () => {
  const [filters, setFilters] = useState({
    keyword: "",
    batch: "",
    country: "",
    jobLocation: "",
    sort: "asc",
    view: "grid", // default to grid
    page: 1,
    limit: 10,
  });

  const generateBatches = (startBatch = 1): number[] => {
    const currentBatch = Number(new Date().getFullYear().toString().slice(-2));
    const batches: number[] = [];
    for (let batch = startBatch; batch <= currentBatch; batch++) {
      batches.push(batch);
    }
    return batches;
  };

  const batches = generateBatches();

  const [allAlumni, setAllAlumni] = useState<Alumni[]>([]);
  const [alumniList, setAlumniList] = useState<Alumni[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  const fetchAlumni = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.keyword) params.append("keyword", filters.keyword);
      if (filters.batch) params.append("batchNo", filters.batch);
      if (filters.country) params.append("country", filters.country);
      if (filters.jobLocation) params.append("jobLocation", filters.jobLocation);

      const url = `${process.env.NEXT_PUBLIC_API_URL}/users/alumni?${params.toString()}`;
      const res = await axios.get(url, { withCredentials: true });
      const fetchedAlumni: Alumni[] = res.data.alumni || [];

      const sortedAlumni = [...fetchedAlumni].sort((a, b) => {
        return filters.sort === "asc"
          ? a.fullName.localeCompare(b.fullName)
          : b.fullName.localeCompare(a.fullName);
      });

      setAllAlumni(sortedAlumni);

      const startIndex = (filters.page - 1) * filters.limit;
      const paginated = sortedAlumni.slice(startIndex, startIndex + filters.limit);
      setAlumniList(paginated);
      setTotalPages(Math.ceil(sortedAlumni.length / filters.limit));
    } catch (error) {
      console.error("Error fetching alumni:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value, page: 1 }));
  };

  const handleSearch = () => {
    setFilters((prev) => ({ ...prev, page: 1 }));
    fetchAlumni();
  };

  useEffect(() => {
    fetchAlumni();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.page, filters.sort]);

  return (
    <div className="p-6 space-y-6 mt-40 max-w-screen-xl mx-auto">
      <h1 className="text-3xl font-bold text-center text-gray-800">Explore Our Alumni</h1>

      {/* Search Bar */}
      <div className="flex flex-wrap gap-4 justify-center items-center bg-gray-100 p-5 rounded-lg shadow-sm">
        <input
          type="text"
          name="keyword"
          placeholder="Search by name..."
          value={filters.keyword}
          onChange={handleInputChange}
          className="border border-gray-300 px-4 py-2 rounded w-72 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <Button onClick={handleSearch} className="flex items-center gap-2">
          <Search size={18} /> Search
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8">
        {/* Sidebar */}
        <aside className="bg-white p-5 rounded-lg shadow space-y-6 border">
          <div className="flex justify-between items-center text-lg font-semibold text-gray-700">
            <span>Filters</span>
            <button
              onClick={() => {
                setFilters((prev) => ({
                  ...prev,
                  batch: "",
                  country: "",
                  jobLocation: "",
                  sort: "asc",
                  page: 1,
                }));
                fetchAlumni();
              }}
              className="text-sm text-blue-600 hover:underline"
            >
              Reset
            </button>
          </div>

          <div className="space-y-4 text-sm text-gray-600">
            <label className="block font-medium">
              Batch
              <select
                name="batch"
                value={filters.batch}
                onChange={handleInputChange}
                className="w-full border mt-1 px-3 py-2 rounded"
              >
                <option value="">All</option>
                {batches.map((batch) => (
                  <option key={batch} value={batch}>
                    {batch}
                  </option>
                ))}
              </select>
            </label>

            {/* <label className="block font-medium">
              Current Country
              <input
                name="country"
                value={filters.country}
                onChange={handleInputChange}
                className="w-full border mt-1 px-3 py-2 rounded"
                placeholder="e.g. Bangladesh"
              />
            </label> */}

            {/* <label className="block font-medium">
              Job Location
              <input
                name="jobLocation"
                value={filters.jobLocation}
                onChange={handleInputChange}
                className="w-full border mt-1 px-3 py-2 rounded"
                placeholder="e.g. Dhaka"
              />
            </label> */}

            <Button onClick={handleSearch} className="w-full mt-4" variant="default">
              Apply Filters
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Alumni List</h2>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <label>
                Sort by:
                <select
                  name="sort"
                  value={filters.sort}
                  onChange={handleInputChange}
                  className="ml-2 border px-2 py-1 rounded"
                >
                  <option value="asc">A → Z</option>
                  <option value="desc">Z → A</option>
                </select>
              </label>

              <div className="flex items-center gap-2">
                View:
                <button onClick={() => setFilters((p) => ({ ...p, view: "list" }))}>
                  <List size={20} className={filters.view === "list" ? "text-blue-700" : ""} />
                </button>
                <button onClick={() => setFilters((p) => ({ ...p, view: "grid" }))}>
                  <Grid size={20} className={filters.view === "grid" ? "text-blue-700" : ""} />
                </button>
              </div>
            </div>
          </div>

          {/* Alumni Cards */}
          {loading ? (
            <p className="text-center text-gray-500 py-8">Loading alumni...</p>
          ) : alumniList.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No alumni found</p>
          ) : (
            <div
              className={`grid gap-6 ${
                filters.view === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-2"
              }`}
            >
              {alumniList.map((alumni) =>
                filters.view === "grid" ? (
                  <Card
                    key={alumni._id}
                    className="group hover:shadow-lg transition-all duration-300 border border-gray-200"
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col items-center text-center space-y-4">
                        <div className="relative">
                          <Image
                            src={alumni.avatar?.url || "/default-avatar.png"}
                            alt={alumni.fullName}
                            width={80}
                            height={80}
                            className="rounded-full object-cover ring-2 ring-gray-200 shadow-md"
                          />
                        </div>

                        <div className="space-y-2 w-full">
                          <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-700 transition-colors">
                            {alumni.fullName}
                          </h3>

                          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>Batch {alumni.session}</span>
                          </div>

                          {alumni.industry && (
                            <Badge variant="secondary" className="text-xs">
                              {alumni.industry}
                            </Badge>
                          )}
                        </div>

                        <Link href={`/alumni/${alumni._id}`} className="w-full">
                          <Button
                            className="w-full mt-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                            variant="outline"
                          >
                            View Profile
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card
                    key={alumni._id}
                    className="group hover:shadow-lg transition-all duration-300 border border-gray-200 flex flex-row items-center gap-4 p-4"
                  >
                    {/* Profile picture on left */}
                    <div className="relative flex-shrink-0">
                      <Image
                        src={alumni.avatar?.url || "/default-avatar.png"}
                        alt={alumni.fullName}
                        width={80}
                        height={80}
                        className="rounded-full object-cover ring-2 ring-gray-200 shadow-md"
                      />
                    </div>

                    {/* Content on right */}
                    <div className="flex flex-col flex-grow">
                      <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-700 transition-colors">
                        {alumni.fullName}
                      </h3>

                      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                        <Calendar className="h-4 w-4" />
                        <span>Batch {alumni.session}</span>
                      </div>

                      {alumni.industry && (
                        <Badge variant="secondary" className="text-xs mb-2">
                          {alumni.industry}
                        </Badge>
                      )}

                      <Link href={`/alumni/${alumni._id}`} className="self-start mt-auto">
                        <Button
                          variant="outline"
                          className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                        >
                          View Profile
                        </Button>
                      </Link>
                    </div>
                  </Card>
                )
              )}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-6 pt-4 text-sm font-medium">
              <Button
                variant="outline"
                disabled={filters.page === 1}
                onClick={() => setFilters((prev) => ({ ...prev, page: prev.page - 1 }))}
              >
                Previous
              </Button>

              <span className="px-4 py-2 text-gray-700">
                Page {filters.page} of {totalPages}
              </span>

              <Button
                variant="outline"
                disabled={filters.page === totalPages}
                onClick={() => setFilters((prev) => ({ ...prev, page: prev.page + 1 }))}
              >
                Next
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const ProtectedAdminPage = (): React.ReactNode => {
  return (
    <RoleGuard allowedRoles={["admin", "alumni", "student"]}>
      <AlumniDirectoryPage />
    </RoleGuard>
  );
};

export default ProtectedAdminPage;
