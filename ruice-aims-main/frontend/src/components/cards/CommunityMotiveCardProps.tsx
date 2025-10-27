import Image from "next/image";
import type { ElementType } from "react";
import React from "react";

type CommunityMotiveCardProps = {
  icon: string;
  title: string;
  content: string;
};

const CommunityMotiveCard = ({ icon, title, content }: CommunityMotiveCardProps) => {
  return (
    <>
      <div className="flex flex-col">
        <div className="bg-white shadow-xl flex items-center justify-center w-20 h-20 rounded-t-[5px] rounded-bl-[5px] rounded-br-[25px] mb-4">
          <Image src={icon} alt="Icon" height={36} width={36} className="h-9 w-9" />
        </div>
        <h2 className="font-medium text-2xl leading-[150%] text-black mb-2 max-w-32">{title}</h2>
        <p className="font-normal text-base leading-[150%] text-black">{content}</p>
      </div>
    </>
  );
};

export default CommunityMotiveCard;
