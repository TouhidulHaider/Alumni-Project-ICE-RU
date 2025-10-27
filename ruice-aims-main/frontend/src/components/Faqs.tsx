import React from "react";
import FaqCard from "./cards/FaqCard";

type Faq = {
  icon?: string;
  question: string;
  answer: string;
};

const Faqs = ({ faqs, error }: { faqs: Faq[]; error?: string }) => {
  return (
    <section className="w-full my-[100px]">
      <div className="mb-14 max-w-2xl mx-auto">
        <h2 className="font-semibold text-3xl leading-[150%] mb-4 text-center text-[#13263c]">
          Frequently Asked Questions
        </h2>
        <p className="font-normal text-base leading-[170%] text-center tracking-normal text-[#7E8299]">
          Got a question? Here are some common things people ask about our alumni platform. (If you
          still need help, feel free to contact the developer team below.)
        </p>
      </div>

      {error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <div className="flex flex-wrap justify-center gap-10">
          {faqs.map((faq, index) => (
            <FaqCard key={index} icon={faq.icon} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Faqs;
