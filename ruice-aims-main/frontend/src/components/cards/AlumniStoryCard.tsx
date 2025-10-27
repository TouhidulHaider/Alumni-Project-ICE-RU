import Image from "next/image";
import React from "react";

type AlumniStoryCardProps = {
  image: string;
  name: string;
  designation: string;
  batch?: string;
  story: string;
};

const AlumniStoryCard = ({ image, name, designation, batch, story }: AlumniStoryCardProps) => {
  
  return (
    <div className="bg-white p-10 rounded-[20px] drop-shadow-xl w-[350px]">
      <div className="flex justify-start items-center gap-3">
        <Image
          src={image}
          alt={name}
          width={50}
          height={50}
          className="rounded-full w-[50px] h-[50px]"
        />
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold text-base leading-[150%] text-[#13263C]">{name}</h3>
          <p className="font-normal text-xs leading-[150%] text-[#7E8299]">{designation}</p>
        </div>
      </div>

      <p className="font-semibold text-lg leading-[150%] text-[#13263C] mt-5 min-h-[140px]">
        {story}
      </p>
      {batch && (
        <p className="font-semibold text-xl leading-[150%] items-end text-black text-end mt-5">
          Batch of {batch}
        </p>
      )}
    </div>
  );
};

export default AlumniStoryCard;
