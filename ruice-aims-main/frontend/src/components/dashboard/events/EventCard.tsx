"use client";

import Image from "next/image";
import React from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

export type EventType = {
  _id: string;
  title: string;
  location: string;
  shortDescription: string;
  longDescription: string;
  eventStartDate: string;
  eventEndDate: string;
  featureImage?: string;
  applyLink?: string;
};

type Props = EventType & {
  isAdmin?: boolean;
  onEdit?: (event: EventType) => void;
  onDelete?: (id: string) => void;
};

const EventCard = ({
  _id,
  title,
  location,
  shortDescription,
  longDescription,
  eventStartDate,
  eventEndDate,
  featureImage,
  applyLink,
  isAdmin = false,
  onEdit,
  onDelete,
}: Props) => {
  const handleDelete = async () => {
    try {
      const confirmed = window.confirm("Are you sure you want to delete this event?");
      if (!confirmed) return;

      const res = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/events/${_id}`, {
        withCredentials: true,
      });

      toast.success("Event deleted successfully");
      onDelete?.(_id);
    } catch (err) {
      toast.error("Failed to delete event");
      console.error(err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border relative">
      {/* Feature image or placeholder */}
      {featureImage ? (
        <div className="relative w-full h-48">
          <Image
            src={featureImage}
            alt={title}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
          />
        </div>
      ) : isAdmin ? (
        <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400 text-sm italic">
          No image provided
        </div>
      ) : null}

      <div className="p-4 space-y-2">
        <h2 className="text-xl font-bold text-[#13263C]">{title}</h2>
        <p className="text-sm text-[#7E8299]">{location}</p>
        <p className="text-gray-700 text-sm">{shortDescription}</p>
        <p className="text-sm text-gray-600">
          📅 {new Date(eventStartDate).toLocaleDateString()} -{" "}
          {new Date(eventEndDate).toLocaleDateString()}
        </p>

        {/* Apply Link or fallback */}
        {applyLink ? (
          <a
            href={applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 text-sm font-medium text-blue-600 hover:underline"
          >
            Apply Now →
          </a>
        ) : isAdmin ? (
          <p className="text-sm text-red-400 italic">No apply link</p>
        ) : null}

        {/* Admin-only: Show full description & buttons */}
        {isAdmin && (
          <>
            <details className="text-sm text-gray-600 mt-2">
              <summary className="cursor-pointer text-blue-500">View full description</summary>
              <p className="mt-1 whitespace-pre-line">
                {longDescription || "No long description provided"}
              </p>
            </details>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() =>
                  onEdit?.({
                    _id,
                    title,
                    location,
                    shortDescription,
                    longDescription,
                    eventStartDate,
                    eventEndDate,
                    featureImage,
                    applyLink,
                  })
                }
                className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
              >
                <Pencil className="w-4 h-4" />
                Edit
              </button>

              <button
                onClick={handleDelete}
                className="flex items-center gap-1 text-sm text-red-600 hover:underline"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EventCard;
