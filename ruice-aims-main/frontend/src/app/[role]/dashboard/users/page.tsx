"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Pencil, Trash2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  fetchAllUsers,
  updateUserByAdmin,
  deleteUserByAdmin,
} from "@/lib/redux/features/profile/profileThunks";
import { sendApprovalLinkThunk } from "@/lib/redux/features/auth/authThunks";
import type { AppDispatch, RootState } from "@/lib/redux/store";
import type { IUser } from "@/types/user";
import { toast } from "sonner";

const ManageUsers = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { users, loading, error } = useSelector((state: RootState) => state.userProfile);

  const [editUser, setEditUser] = useState<IUser | null>(null);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [isSendingApproval, setIsSendingApproval] = useState(false);

  useEffect(() => {
    dispatch(fetchAllUsers());
  }, [dispatch]);

  const handleDelete = async (userId: string) => {
    await dispatch(deleteUserByAdmin(userId));
    dispatch(fetchAllUsers());
  };

  const handleEditClick = (user: IUser) => {
    setEditUser(user);
    setOpenEditModal(true);
  };

  const handleEditSubmit = async () => {
    if (!editUser) return;

    const originalUser = users.find((u) => u._id === editUser._id);
    if (!originalUser) return;

    const approvalChangedToApproved = !originalUser.isApproved && editUser.isApproved;

    if (approvalChangedToApproved) {
      setIsSendingApproval(true);
      const message = (await dispatch(sendApprovalLinkThunk(editUser.uniId))) as string;
      setIsSendingApproval(false);
      toast.success(message);

      setOpenEditModal(false);
      dispatch(fetchAllUsers());
      return;
    }

    await dispatch(
      updateUserByAdmin({
        id: editUser._id,
        updateData: {
          fullName: editUser.fullName,
          email: editUser.email,
          role: editUser.role,
          // isApproved handled via approval email flow
        },
      }),
    );

    setOpenEditModal(false);
    dispatch(fetchAllUsers());
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-[#13263C]">Manage Users</h1>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-gray-500" />
        </div>
      ) : error ? (
        <p className="text-red-500 text-center">{error}</p>
      ) : users?.length === 0 ? (
        <p className="text-center text-gray-500">No users found.</p>
      ) : (
        <div className="overflow-x-auto border rounded-lg">
          <table className="min-w-full bg-white text-sm">
            <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
              <tr>
                <th className="text-left p-4">Name</th>
                <th className="text-left p-4">Email</th>
                <th className="text-left p-4">Role</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((user) => (
                <tr key={user._id} className="border-t">
                  <td className="p-4">{user.fullName}</td>
                  <td className="p-4">{user.email}</td>
                  <td className="p-4 capitalize">{user.role}</td>
                  <td className="p-4">
                    {user.isApproved ? (
                      <span className="text-green-600 font-semibold">Approved</span>
                    ) : (
                      <span className="text-orange-500 font-semibold">Pending</span>
                    )}
                  </td>
                  <td className="p-4 space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleEditClick(user)}>
                      <Pencil size={14} />
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(user._id)}>
                      <Trash2 size={14} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Modal */}
      <Dialog open={openEditModal} onOpenChange={setOpenEditModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>
          {editUser && (
            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium mb-1">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={editUser.fullName}
                  onChange={(e) => setEditUser({ ...editUser, fullName: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={editUser.email}
                  onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium mb-1">Role</label>
                <Select
                  value={editUser.role}
                  onValueChange={(value) =>
                    setEditUser({ ...editUser, role: value as IUser["role"] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="alumni">Alumni</SelectItem>
                    <SelectItem value="faculty">Faculty</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Approval - only show if NOT approved */}
              {!editUser.isApproved && (
                <div>
                  <label className="block text-sm font-medium mb-1">Approval</label>
                  <Select
                    value={editUser.isApproved ? "approved" : "pending"}
                    onValueChange={(value) => {
                      if (value === "pending") {
                        setEditUser({ ...editUser, isApproved: false });
                      } else {
                        setEditUser({ ...editUser, isApproved: true });
                      }
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <Button className="w-full" onClick={handleEditSubmit} disabled={isSendingApproval}>
                {isSendingApproval ? "Sending Approval Email..." : "Save Changes"}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ManageUsers;
