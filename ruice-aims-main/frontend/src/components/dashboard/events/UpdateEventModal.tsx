"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useState } from "react";
import axios from "axios";
import type { EventType } from "@/components/dashboard/events/EventCard";

interface Props {
  event: EventType;
  onClose: () => void;
  onEventUpdated: () => void;
}

export const uploadToCloudinary = async (
  file: File,
): Promise<{
  url: string;
  public_id: string;
}> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_PRESET!);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!res.ok) throw new Error("Image upload failed");

  const data = await res.json();
  return {
    url: data.secure_url,
    public_id: data.public_id,
  };
};

const UpdateEventModal = ({ event, onClose, onEventUpdated }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { isSubmitting },
  } = useForm<EventType>({
    defaultValues: {
      ...event,
      eventStartDate: event.eventStartDate.slice(0, 10),
      eventEndDate: event.eventEndDate.slice(0, 10),
    },
  });

  const [updating, setUpdating] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const onSubmit = async (data: EventType) => {
    try {
      setUpdating(true);
      await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/events/${event._id}`, data, {
        withCredentials: true,
      });

      toast.success("Event updated successfully");
      onClose();
      onEventUpdated();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update event");
    } finally {
      setUpdating(false);
    }
  };

  const featureImage = watch("featureImage");

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const { url } = await uploadToCloudinary(file);
      setValue("featureImage", url, { shouldValidate: true, shouldDirty: true });
      toast.success("Image uploaded successfully");
    } catch (error) {
      console.error(error);
      toast.error("Image upload failed");
    } finally {
      setUploadingImage(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent
        className="max-w-3xl max-h-[80vh] overflow-y-auto"
        style={{ overscrollBehavior: "contain" }}
      >
        <DialogHeader>
          <DialogTitle>Update Event</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title */}
          <div className="col-span-1">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              id="title"
              type="text"
              {...register("title", { required: true })}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Event title"
            />
          </div>

          {/* Location */}
          <div className="col-span-1">
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <input
              id="location"
              type="text"
              {...register("location", { required: true })}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Event location"
            />
          </div>

          {/* Start Date */}
          <div className="col-span-1">
            <label
              htmlFor="eventStartDate"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Start Date
            </label>
            <input
              id="eventStartDate"
              type="date"
              {...register("eventStartDate", { required: true })}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>

          {/* End Date */}
          <div className="col-span-1">
            <label htmlFor="eventEndDate" className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <input
              id="eventEndDate"
              type="date"
              {...register("eventEndDate", { required: true })}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>

          {/* Feature Image URL Input */}
          <div className="col-span-1">
            <label htmlFor="featureImage" className="block text-sm font-medium text-gray-700 mb-1">
              Feature Image URL (Optional)
            </label>
            {/* <input
              id="featureImage"
              type="url"
              {...register("featureImage")}
              className="w-full border border-gray-300 rounded-md px-3 py-2 mb-2"
              placeholder="https://example.com/image.jpg"
            /> */}
            {/* Upload Button */}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              disabled={uploadingImage}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:border file:border-gray-300 file:rounded-md file:text-sm file:font-semibold file:bg-gray-100 hover:file:bg-gray-200 cursor-pointer"
            />
            {uploadingImage && <p className="text-sm text-blue-600 mt-1">Uploading image...</p>}
            {featureImage && (
              <img
                src={featureImage}
                alt="Uploaded preview"
                className="mt-2 w-full max-h-48 object-contain rounded-md border"
              />
            )}
          </div>

          {/* Apply Link */}
          <div className="col-span-1">
            <label htmlFor="applyLink" className="block text-sm font-medium text-gray-700 mb-1">
              Apply Link (Optional)
            </label>
            <input
              id="applyLink"
              type="url"
              {...register("applyLink")}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="https://example.com/apply"
            />
          </div>

          {/* Short Description */}
          <div className="col-span-1 md:col-span-2">
            <label
              htmlFor="shortDescription"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Short Description
            </label>
            <textarea
              id="shortDescription"
              rows={3}
              {...register("shortDescription", { required: true })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 resize-none"
              placeholder="Short description for event card"
            />
          </div>

          {/* Long Description */}
          <div className="col-span-1 md:col-span-2">
            <label
              htmlFor="longDescription"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Long Description
            </label>
            <textarea
              id="longDescription"
              rows={6}
              {...register("longDescription", { required: true })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 resize-none"
              placeholder="Detailed event information"
            />
          </div>

          {/* Submit Button */}
          <div className="col-span-1 md:col-span-2">
            <Button
              type="submit"
              disabled={isSubmitting || updating || uploadingImage}
              className="w-full"
            >
              {updating ? "Updating..." : "Update Event"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateEventModal;
