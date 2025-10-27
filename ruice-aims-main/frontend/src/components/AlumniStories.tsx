"use client";

import React, { useRef, useState, useEffect } from "react";
import AlumniStoryCard from "./cards/AlumniStoryCard";
import ArrowRightCircleIcon from "./icons/ArrowRightCircle";

type Story = {
  user: {
    fullName: string;
    avatar: {
      url: string;
    };
    designation: string;
    batchNo: string;
  };
  story: string;
};

const AlumniStories = ({ stories, error }: { stories: Story[]; error?: string }) => {
  const scrollRef = useRef<HTMLUListElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const container = scrollRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      const buffer = 20;
      setCanScrollLeft(scrollLeft > buffer);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - buffer);
    }
  };

  const handleScrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -400, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    scrollRef.current?.scrollBy({ left: 400, behavior: "smooth" });
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    container.addEventListener("scroll", checkScroll);
    checkScroll();
    return () => container.removeEventListener("scroll", checkScroll);
  }, []);

  return (
    <section className="relative">
      <div className="w-[85%] mx-auto">
        <div className="flex flex-col items-center justify-center gap-3 max-w-[720px] mx-auto mb-[60px]">
          <h2 className="font-semibold text-3xl leading-[150%] text-center text-[#13263C]">
            Voices from Our Alumni
          </h2>
          <p className="font-normal text-base leading-[150%] text-center text-[#7E8299]">
            Hear how our alumni stay inspired, connected, and involved — through shared stories,
            lasting friendships, and meaningful opportunities.
          </p>
        </div>

        {error ? (
          <p className="text-center text-red-500 mb-10">{error}</p>
        ) : (
          <ul
            ref={scrollRef}
            className="flex py-8 gap-[60px] overflow-x-auto scroll-smooth snap-x snap-mandatory px-4 scrollbar-hide relative"
          >
            {stories.map((story, index) => (
              <li key={index} className="inline-block snap-start shrink-0">
                <AlumniStoryCard
                  image={story.user.avatar.url}
                  name={story.user.fullName}
                  designation={story.user.designation}
                  batch={story.user.batchNo}
                  story={story.story}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      {!error && canScrollLeft && (
        <button
          onClick={handleScrollLeft}
          className="absolute left-0 top-2/3 transform -translate-y-1/2 z-10 hover:scale-105 transition-transform"
        >
          <div className="rotate-180">
            <ArrowRightCircleIcon />
          </div>
        </button>
      )}

      {!error && canScrollRight && (
        <button
          onClick={handleScrollRight}
          className="absolute right-0 top-2/3 transform -translate-y-1/2 hover:scale-105 transition-transform"
        >
          <ArrowRightCircleIcon />
        </button>
      )}
    </section>
  );
};

export default AlumniStories;
