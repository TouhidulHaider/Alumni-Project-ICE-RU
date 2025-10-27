"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import RoleGuard from "@/lib/hoc/roleGuard";

type UnapprovedUser = {
  _id: string;
  fullName: string;
  email: string;
  uniId: string;
  role: string;
};

const ApprovalRequests = () => {
  const [users, setUsers] = useState<UnapprovedUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUnapprovedUsers = async () => {
      try {
        const res = await axios.get<UnapprovedUser[]>(
          `${process.env.NEXT_PUBLIC_API_URL}/users/unapproved`,
          { withCredentials: true },
        );
        setUsers(res.data);
      } catch (error) {
        // toast.error("Failed to fetch users.");
      } finally {
        setLoading(false);
      }
    };

    void fetchUnapprovedUsers();
  }, []);

  const handleApprove = async (user: UnapprovedUser) => {
    try {
      const res = await axios.post<{ message: string }>(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/${user.uniId}/send-approval-link`,
        {},
        { withCredentials: true },
      );
      toast.success(res.data.message || `Verification email sent to ${user.email}.`);
      setUsers((prev) => prev.filter((u) => u._id !== user._id));
    } catch (error) {
      let errorMessage = "Login failed. Please try again.";
      if (axios.isAxiosError(error) && error.response?.data) {
        const responseData = error.response.data as { message?: string };
        if (typeof responseData.message === "string") {
          errorMessage = responseData.message;
        }
      }
      toast.error(errorMessage);
    }
  };

  const handleDecline = (id: string) => {
    setUsers((prev) => prev.filter((user) => user._id !== id));
    toast.success("User declined.");
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Manual Approval Requests</h2>

      {loading ? (
        <p>Loading...</p>
      ) : users.length === 0 ? (
        <p>No users pending manual approval.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border border-gray-200 rounded-md">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border">SI No.</th>
                <th className="px-4 py-2 border">Student ID</th>
                <th className="px-4 py-2 border">Full Name</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user._id} className="text-center">
                  <td className="px-4 py-2 border">{index + 1}</td>
                  <td className="px-4 py-2 border">{user.uniId}</td>
                  <td className="px-4 py-2 border">{user.fullName}</td>
                  <td className="px-4 py-2 border space-x-2">
                    <button
                      onClick={() => void handleApprove(user)}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleDecline(user._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Decline
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const ProtectedApprovalRequestsPage = () => (
  <RoleGuard allowedRoles={["admin"]}>
    <ApprovalRequests />
  </RoleGuard>
);

export default ProtectedApprovalRequestsPage;
