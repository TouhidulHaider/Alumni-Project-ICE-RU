import Image from "next/image";
import Link from "next/link";
import React from "react";
import AlumniBtn from "./buttons/AlumniBtn";

const HeroSection = () => {
  return (
    <section className="flex flex-col gap-20 lg:flex-row items-center justify-between z-30 mt-40 mb-10">
      <div className="left md:-mt-20">
        <h2 className="text-6xl font-medium leading-[150%] text-white capitalize ">Bringing Our</h2>
        <h2 className="text-6xl font-medium leading-[150%] text-white capitalize ">
          Alumni Back Home
        </h2>
        <p className="font-normal text-lg leading-[150%] text-white">
          Explore your alumni network, post job offers, or relive campus memories — all in one
          place.
        </p>
        <AlumniBtn />
      </div>
      <div className="right flex gap-8">
        <div className="flex flex-col gap-8">
          <Image width={335} height={315} src={"/image1.png"} alt="Hero Image" />

          <Image width={335} height={315} src={"/image2.png"} alt="Hero Image" />
        </div>

        <div className="mt-20">
          <Image width={325} height={655} src={"/image3.png"} alt="Hero Image" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
