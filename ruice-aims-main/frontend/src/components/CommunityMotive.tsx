import React from "react";

import { COMMINITY_MOTIVE_CONTENT } from "@/constants";

import CommunityMotiveCard from "./cards/CommunityMotiveCardProps";

const CommunityMotive = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-20 bg-white px-14 py-24 rounded-lg">
      <div>
        <h2 className="font-medium text-base leading-[150%] text-center text-black">Overview</h2>
        <h3 className="font-medium text-3xl leading-[150%] text-black text-center capitalize mb-3">
          Why This Community Exists?
        </h3>
        <p className="font-normal text-base leading-[150%] text-[#666666] text-center">
          RUICEAA brings Rajshahi University ICE alumni together — to reconnect, share, and grow as
          one community.
        </p>
      </div>

      <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {COMMINITY_MOTIVE_CONTENT.map((item, index) => (
          <CommunityMotiveCard
            icon={item.icon}
            title={item.title}
            content={item.content}
            key={index}
          />
        ))}
      </div>
    </section>
  );
};

export default CommunityMotive;
