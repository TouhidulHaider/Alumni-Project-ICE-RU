import Image from "next/image";
import Link from "next/link";
import React from "react";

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
  isPast?: boolean;
};

const EventCard = ({
  _id,
  title,
  location,
  shortDescription,
  eventStartDate,
  eventEndDate,
  featureImage,
  applyLink,
  isPast = false,
}: EventType) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border hover:shadow-md transition overflow-hidden flex flex-col">
      {/* Image */}
      {featureImage && (
        <div className="relative w-full h-48">
          <Image src={featureImage} alt={title} fill className="object-cover" priority />
        </div>
      )}

      {/* Content */}
      <div className="p-5 space-y-2 flex-1">
        <h3 className="text-xl font-semibold text-[#13263C]">{title}</h3>
        <p className="text-sm text-[#7E8299]">{location}</p>
        <p className="text-gray-700 text-sm line-clamp-3">{shortDescription}</p>
        <p className="text-sm text-gray-600">
          📅 {new Date(eventStartDate).toLocaleDateString()} -{" "}
          {new Date(eventEndDate).toLocaleDateString()}
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center px-5 pb-5">
        {applyLink ? (
          isPast ? (
            <button
              disabled
              className="text-sm font-medium text-gray-400 cursor-not-allowed"
              title="Event is over"
            >
              Apply Closed
            </button>
          ) : (
            <a
              href={applyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Apply Now →
            </a>
          )
        ) : (
          <span className="text-sm text-gray-400">No application link</span>
        )}

        <Link
          href={`/events/${_id}`}
          className="text-sm font-medium text-[#175CD3] hover:underline"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
