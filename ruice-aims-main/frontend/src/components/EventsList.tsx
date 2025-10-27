"use client";

import React from "react";
import Link from "next/link";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

type Event = {
  _id: string;
  title: string;
  eventStartDate: string;
  location: string;
  description: string;
  shortDescription: string;
};

const EventsList = ({ events, error }: { events: Event[]; error?: string }) => {
  const shouldShowViewAll = events?.length > 3;
  const visibleEvents = shouldShowViewAll ? events.slice(0, 3) : events;

  return (
    <section className="mt-24 -mb-40">
      {/* Header */}
      <div className="flex items-center justify-center gap-6 mb-12">
        <h2 className="font-semibold text-[32px] leading-[150%] text-[#13263C] flex-1 whitespace-nowrap">
          Upcoming Events
        </h2>
        <div className="bg-[#8EADE3] h-0.5 w-full"></div>
      </div>

      {/* Event Cards */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {error ? (
          <p className="text-center text-red-500 col-span-full">{error}</p>
        ) : visibleEvents.length > 0 ? (
          <>
            {visibleEvents.map((event) => (
              <div
                key={event._id}
                className="bg-white rounded-lg shadow hover:shadow-lg p-6 space-y-4 transition"
              >
                <h3 className="text-xl font-semibold text-blue-900">{event.title}</h3>

                <p>{event.shortDescription}</p>

                <div className="flex items-center text-gray-600 text-sm gap-2">
                  <Calendar size={16} className="text-blue-700" />
                  {new Date(event.eventStartDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>

                <div className="flex items-center text-gray-600 text-sm gap-2">
                  <MapPin size={16} className="text-blue-700" />
                  {event.location}
                </div>

                <p className="text-gray-700 text-sm line-clamp-3">{event.description}</p>
              </div>
            ))}

            {/* View All Events Card */}
            {shouldShowViewAll && (
              <Link
                href="/events"
                className="flex flex-col items-center justify-center bg-gradient-to-br from-[#E0ECFF] to-[#F1F6FF] text-[#175CD3] border border-blue-100 hover:shadow-md transition rounded-lg p-6 space-y-3"
              >
                <ArrowRight size={32} />
                <span className="text-lg font-medium">View All Events</span>
              </Link>
            )}
          </>
        ) : (
          <p className="text-center text-gray-500 col-span-full">No upcoming events available.</p>
        )}
      </div>
    </section>
  );
};

export default EventsList;
