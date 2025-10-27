"use client";

import Image from "next/image";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { CheckCircle, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

import type { RootState, AppDispatch } from "@/lib/redux/store";
import { deleteStory, updateStory } from "@/lib/redux/features/story/storyThunks";

type AlumniStoryCardProps = {
  data: {
    _id: string;
    status?: string;
    user: {
      avatar: {
        public_id: string;
        url: string;
      };
      fullName: string;
      designation: string;
      batchNo: string;
    };
    story: string;
  };
};

const AlumniStoryCard = ({ data }: AlumniStoryCardProps) => {
  const { _id: storyId, user, story, status } = data;

  const dispatch = useDispatch<AppDispatch>();
  const role = useSelector((state: RootState) => state.auth.user.role);

  const handleDelete = async () => {
    const confirmed = window.confirm("Are you sure you want to delete this story?");
    if (!confirmed) return;

    try {
      await dispatch(deleteStory(storyId)).unwrap();
      toast.success("Story deleted successfully");
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || "Failed to delete story";
      toast.error(message);
    }
  };

  const handleApprove = async () => {
    try {
      await dispatch(updateStory({ id: storyId, updateData: { status: "approved" } })).unwrap();
      toast.success("Story approved successfully");
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || "Failed to approve story";
      toast.error(message);
    }
  };

  const handleEdit = () => {
    toast.info("Edit feature coming soon...");
  };

  return (
    <div className="relative bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 w-full h-full flex flex-col justify-between">
      {/* User Info */}
      <div className="flex items-center gap-4">
        <Image
          src={user.avatar.url || "/default-avatar.png"}
          alt={user.fullName}
          width={50}
          height={50}
          className="rounded-full object-cover w-12 h-12"
        />
        <div>
          <h3 className="font-semibold text-lg text-[#13263C]">{user.fullName}</h3>
          <p className="text-sm text-[#7E8299]">{user.designation}</p>
        </div>
      </div>

      {/* Story */}
      <p className="text-[#13263C] text-sm mt-4 flex-1">
        {story.length > 200 ? `${story.slice(0, 200)}...` : story}
      </p>

      {/* Batch Info & Approved Badge */}
      <div className="flex justify-between items-center mt-4">
        {user.batchNo && (
          <p className="text-sm font-medium text-gray-600">Batch of {user.batchNo}</p>
        )}
        {status === "approved" && (
          <div className="flex items-center text-green-600 text-sm font-semibold gap-1">
            <CheckCircle size={16} />
            Approved
          </div>
        )}
      </div>

      {/* Action Buttons */}
      {(role === "alumni" || role === "admin") && (
        <div className="absolute top-4 right-4 flex items-center gap-2">
          {role === "alumni" && (
            <>
              <Pencil
                size={18}
                className="cursor-pointer text-blue-600 hover:text-blue-800"
                onClick={handleEdit}
              />
              <Trash2
                size={18}
                className="cursor-pointer text-red-600 hover:text-red-800"
                onClick={handleDelete}
              />
            </>
          )}

          {role === "admin" && (
            <>
              {status === "pending" && (
                <CheckCircle
                  size={18}
                  className="cursor-pointer text-green-600 hover:text-green-800"
                  onClick={handleApprove}
                />
              )}
              <Trash2
                size={18}
                className="cursor-pointer text-red-600 hover:text-red-800"
                onClick={handleDelete}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default AlumniStoryCard;
