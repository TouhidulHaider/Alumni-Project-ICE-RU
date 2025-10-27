import Image from "next/image";
import React from "react";

const ChairmansSpeech = () => {
  return (
    <section className="relative">
      <div className="absolute -top-36 bottom-0 inset-0 bg-gradient-to-b from-[#0245B9] to-[#93C590] trapezoid-up h-[35rem] z-0" />

      <section className="flex flex-col md:flex-row md:justify-between items-center md:items-end order gap-10 mt-[35rem] mb-44 relative container-fluid">
        <div className="flex-2 order-2 md:order-1 ">
          <div className="flex flex-col gap-4 mb-10">
            <h2 className="font-semibold text-3xl leading-[150%] text-white">
              A Message from Our Honorable Chairman
            </h2>

            <p className="font-normal text-base leading-[150%] text-[#E6E6E6]">
              Our alumni are the reflection of our department&apos;s excellence. It fills me with
              pride to see how far our students have gone after graduation — in careers, in
              communities, and as individuals. This platform will serve as a bridge to keep our
              graduates connected, inspired, and engaged with each other and the university.
            </p>
          </div>

          <div>
            <h2 className="font-medium text-xl leading-[150%] text-white">
              Professor Halida Homyara
            </h2>
            <p className="font-medium text-xl leading-[150%] text-white">Chairman, Dept. of ICE</p>
            <p className="font-medium text-xl leading-[150%] text-white">University of Rajshahi</p>
          </div>
        </div>

        <div className="flex-2 flex justify-end items-center order-1 md:order-2">
          <Image
            src={"/chairmans-img.png"}
            width={260}
            height={350}
            className="w-[260px] h-[350px]"
            alt="Chairman's image"
          />
        </div>
      </section>
    </section>
  );
};

export default ChairmansSpeech;
