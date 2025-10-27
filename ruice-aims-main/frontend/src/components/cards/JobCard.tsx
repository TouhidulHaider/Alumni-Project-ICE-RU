// components/cards/JobCard.tsx
import Image from "next/image";
import React from "react";

export type JobType = {
  _id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  applicationDeadline: string;
  shortDescription: string;
  featureImage?: string;
  applyLink: string;
};

const JobCard = ({
  title,
  company,
  location,
  category,
  applicationDeadline,
  shortDescription,
  featureImage,
  applyLink,
}: JobType) => {
  return (
    <div className="bg-white rounded-lg shadow border overflow-hidden">
      {featureImage && (
        <div className="relative w-full h-44">
          <Image src={featureImage} alt={title} fill className="object-cover" priority />
        </div>
      )}

      <div className="p-4 space-y-2">
        <h2 className="text-xl font-bold text-[#13263C]">{title}</h2>
        <p className="text-sm text-gray-700">
          📍 {location} · 🏢 {company}
        </p>
        <p className="text-xs text-blue-600 bg-blue-50 inline-block px-2 py-1 rounded">
          {category}
        </p>
        <p className="text-sm text-gray-600">{shortDescription}</p>
        <p className="text-sm text-gray-500">
          ⏰ Apply by {new Date(applicationDeadline).toLocaleDateString()}
        </p>

        <a
          href={applyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block mt-2 text-sm font-medium text-blue-600 hover:underline"
        >
          Apply Now →
        </a>
      </div>
    </div>
  );
};

export default JobCard;
