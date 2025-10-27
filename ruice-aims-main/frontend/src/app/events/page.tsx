import type { EventType } from "@/components/cards/EventCard";
import EventCard from "@/components/cards/EventCard";
import React from "react";

const EventsPage = async () => {
  let upcomingEvents: EventType[] = [];
  let pastEvents: EventType[] = [];
  let fetchError: string | null = null;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
      cache: "no-store",
      headers: {
        withCredentials: "true",
      },
    });

    if (res.ok) {
      const data = await res.json();
      const events = data.events || [];

      const now = new Date();
      upcomingEvents = events.filter((event: EventType) => new Date(event.eventStartDate) >= now);
      pastEvents = events.filter((event: EventType) => new Date(event.eventStartDate) < now);
    } else {
      fetchError = "Failed to fetch events.";
    }
  } catch (error) {
    console.error("Failed to fetch events", error);
    fetchError = "Something went wrong. Please try again later.";
  }

  return (
    <main className="min-h-screen pt-40 px-4 container-fluid mx-auto">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-[#13263C]">All Events</h1>
        <p className="text-gray-600 text-base mt-2">
          Stay informed with upcoming and past alumni events.
        </p>
      </header>

      {fetchError ? (
        <p className="text-red-500 text-center text-lg mb-10">{fetchError}</p>
      ) : (
        <>
          {/* Upcoming Events Section */}
          <section className="mb-20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-[#13263C]">Upcoming and Running Events</h2>
              <span className="h-px flex-1 bg-gray-200 ml-4" />
            </div>

            {upcomingEvents.length === 0 ? (
              <p className="text-center text-gray-500">No upcoming events at the moment.</p>
            ) : (
              <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {upcomingEvents.map((event) => (
                  <EventCard key={event._id} {...event} isPast={false} />
                ))}
              </div>
            )}
          </section>

          {/* Past Events Section */}
          <section className="mb-20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-[#13263C]">Past Events</h2>
              <span className="h-px flex-1 bg-gray-200 ml-4" />
            </div>

            {pastEvents.length === 0 ? (
              <p className="text-center text-gray-400">No past events available.</p>
            ) : (
              <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {pastEvents.map((event) => (
                  <EventCard key={event._id} {...event} isPast={true} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
};

export default EventsPage;
