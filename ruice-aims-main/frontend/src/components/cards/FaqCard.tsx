import Image from "next/image";
import React from "react";

type FaqCardProps = {
  icon: {
    public_id: string;
    url: string;
  };
  question: string;
  answer: string;
};

const FaqCard = ({ icon, question, answer }: FaqCardProps) => {
  return (
    <div className="bg-white py-10 px-[30px] rounded-[10px] w-sm">
      <div className="flex flex-col gap-2">
        <Image src={icon.url} alt={icon.public_id} width={50} height={50} />

        <h2 className="font-semibold text-xl leading-[150%] tracking-normal text-[#13263C] mt-3">
          {question}
        </h2>
        <p className="font-normal text-base leading-[150%] text-[#7E8299]">{answer}</p>
      </div>
    </div>
  );
};

export default FaqCard;
