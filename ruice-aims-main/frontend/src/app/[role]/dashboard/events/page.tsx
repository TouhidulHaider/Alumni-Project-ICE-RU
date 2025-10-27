"use client";

import { useEffect, useState } from "react";
import RoleGuard from "@/lib/hoc/roleGuard";
import { Button } from "@/components/ui/button";
import CreateEventModal from "@/components/modals/CreateEventModal";

import { PlusCircle } from "lucide-react";
import type { EventType } from "@/components/dashboard/events/EventCard";
import EventCard from "@/components/dashboard/events/EventCard";
import UpdateEventModal from "@/components/dashboard/events/UpdateEventModal";

const EventsPage = () => {
  const [events, setEvents] = useState<EventType[]>([]);
  const [loading, setLoading] = useState(true);
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [editModalEvent, setEditModalEvent] = useState<EventType | null>(null);

  const fetchEvents = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
        cache: "no-store",
        credentials: "include",
      });
      const data = await res.json();
      setEvents(data.events || []);
    } catch (error) {
      console.error("Failed to fetch events", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <main className="pt-40 max-w-6xl mx-auto px-4">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-[#13263C]">All Events</h1>
        <RoleGuard allowedRoles={["admin"]}>
          <Button onClick={() => setOpenCreateModal(true)} className="flex items-center gap-2">
            <PlusCircle className="w-5 h-5" />
            Create Event
          </Button>
        </RoleGuard>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 text-lg">Loading events...</p>
      ) : events.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No upcoming events at the moment.</p>
      ) : (
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event._id}
              {...event}
              isAdmin={true}
              onEdit={(e) => setEditModalEvent(e)}
              onDelete={() => fetchEvents()}
            />
          ))}
        </div>
      )}

      <CreateEventModal
        open={openCreateModal}
        onClose={() => setOpenCreateModal(false)}
        onEventCreated={fetchEvents}
      />

      {editModalEvent && (
        <UpdateEventModal
          event={editModalEvent}
          onClose={() => setEditModalEvent(null)}
          onEventUpdated={fetchEvents}
        />
      )}
    </main>
  );
};

const ProtectedAdminPage = (): React.ReactNode => {
  return (
    <RoleGuard allowedRoles={["admin", "student", "alumni"]}>
      <EventsPage />
    </RoleGuard>
  );
};

export default ProtectedAdminPage;
