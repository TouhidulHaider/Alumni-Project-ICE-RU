import { notFound } from "next/navigation";
import Image from "next/image";
import type { EventType } from "@/components/cards/EventCard";

const EventDetailsPage = async ({ params }: { params: { id: string } }) => {
  const { id } = params;
  let event: EventType | null = null;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`, {
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      event = data.event;
    }
  } catch (error) {
    console.error("Failed to fetch event details:", error);
  }

  if (!event) return notFound();

  const isPast = new Date(event.eventEndDate) < new Date();

  return (
    <main className="min-h-screen py-40 max-w-5xl mx-auto">
      {/* Title */}
      <div className="mb-4">
        <h1 className="text-4xl font-bold text-[#13263C]">{event.title}</h1>
        <div className="flex items-center gap-2 mt-2">
          <p className="text-gray-600">{event.location}</p>
          {isPast && (
            <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
              Past Event
            </span>
          )}
        </div>
        <p className="text-sm text-gray-500 mt-1">
          📅 {new Date(event.eventStartDate).toLocaleDateString()} -{" "}
          {new Date(event.eventEndDate).toLocaleDateString()}
        </p>
      </div>

      {/* Image */}
      {event.featureImage && (
        <div className="relative w-full h-96 mb-8 rounded-xl overflow-hidden">
          <Image
            src={event.featureImage}
            alt={event.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Descriptions */}
      <div className="space-y-6">
        {event.shortDescription && (
          <div>
            <h2 className="text-xl font-semibold text-[#13263C] mb-2">Overview</h2>
            <p className="text-gray-800 text-base">{event.shortDescription}</p>
          </div>
        )}

        {event.longDescription && (
          <div>
            <h2 className="text-xl font-semibold text-[#13263C] mb-2">Details</h2>
            <p className="text-gray-800 whitespace-pre-line leading-relaxed text-base">
              {event.longDescription}
            </p>
          </div>
        )}
      </div>

      {/* Apply Now */}
      <div className="mt-10">
        {event.applyLink ? (
          isPast ? (
            <button
              disabled
              className="bg-gray-300 text-gray-500 px-6 py-2 rounded-md cursor-not-allowed"
              title="This event has already passed"
            >
              Application Closed
            </button>
          ) : (
            <a
              href={event.applyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#175CD3] hover:bg-[#144db3] text-white px-6 py-2 rounded-md font-medium transition"
            >
              Apply Now →
            </a>
          )
        ) : (
          <p className="text-gray-500">No application link provided for this event.</p>
        )}
      </div>
    </main>
  );
};

export default EventDetailsPage;
