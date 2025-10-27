import React from "react";

import type { FaqType } from "@/types/faqs.types";

import FaqCard from "./FaqCard";

type FaqsProps = {
  faqs: FaqType[];
};

const Faqs = ({ faqs }: FaqsProps) => {
  if (faqs.length === 0) {
    return (
      <div className="w-full h-[50vh] flex items-center justify-center">
        <p className="text-gray-500">No FAQs available at the moment.</p>
      </div>
    );
  }

  return (
    <section className="w-full">
      <div className="mb-14 max-w-2xl mx-auto">
        <h2 className="font-semibold text-3xl leading-[150%] mb-4 text-center text-[#13263c]">
          Frequently Asked Questions
        </h2>
        <p className="font-normal text-base leading-[170%] text-center tracking-normal text-[#7E8299]">
          Got a question? Here are some common things people ask about our alumni platform. If you
          still need help, feel free to contact the developer team below.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-10">
        {faqs.map((faq) => (
          <FaqCard faq={faq} key={faq._id} />
        ))}
      </div>
    </section>
  );
};

export default Faqs;
