import Link from "next/link";
import React from "react";

import { QUICK_LINKS } from "@/constants";

import JoinNowBtn from "../buttons/JoinNowBtn";
import FacebookIcon from "../icons/Facebook";
import InstagramIcon from "../icons/Instagram";

const Footer = (): React.ReactNode => {
  return (
    <section className="w-full container-fluid bg-[#09224C] py-12">
      <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-10 ">
        <div className="flex flex-col gap-5 justify-center items-start">
          <div className="logo">
            <h1>
              <Link href="/" className="text-white text-3xl font-semibold">
                RUICEAA
              </Link>
            </h1>
            <p className="font-medium text-xs text-white tracking-tight -mt-1.5">
              Reunite. Relive. Reimagine.
            </p>
          </div>

          <JoinNowBtn />
        </div>

        <ul className="">
          <h2 className="font-bold text-base leading-[140%] tracking-[4%] uppercase text-white mb-3">
            Quick Links
          </h2>
          {QUICK_LINKS.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                className="font-normal text-base leading-[140%] text-white hover:text-[#E6E6E6] transition-colors duration-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="">
          <h2 className="font-bold text-base leading-[140%] tracking-[4%] uppercase text-white mb-3">
            About
          </h2>
        </div>
        <div className="">
          <h2 className="font-bold text-base leading-[140%] tracking-[4%] uppercase text-white mb-3">
            Contact us
          </h2>
          <p className="font-normal text-base leading-[140%] text-white hover:text-[#E6E6E6] transition-colors duration-300">
            4th science building, University of Rajshahi
          </p>
          <Link
            className="font-normal text-base leading-[140%] text-white hover:text-[#E6E6E6] transition-colors duration-300"
            href="mailto:alumni.ice@ru.ac.bd"
          >
            alumni.ice@ru.ac.bd
          </Link>
        </div>
      </div>

      <div className="copyright w-full flex items-center justify-between mt-[60px] flex-col md:flex-row gap-4">
        <p className="font-normal text-base leading-[140%] text-[#F7FAF9] order-2 md:order-1">
          &copy; 2025{" "}
          <Link href="https://alumni-ice@ru.ac.bd" className="hover:underline">
            RUICEAA
          </Link>
          . All rights reserved.
        </p>

        <div className="flex items-center justify-center gap-4 order-1 md:order-2">
          <Link href={"https://www.instagram.com"}>
            <InstagramIcon />
          </Link>

          <Link href={"https://www.facebook.com"}>
            <FacebookIcon />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Footer;
