"use client";

import { Glasses } from "lucide-react";
import Image from "next/image";
import { FaEye } from "react-icons/fa";

export default function MissionVision() {
  return (
    <section className="relative font-serif -mt-8 md:mt-0 py-20 md:py-38 bg-white overflow-hidden">
      {/* CONTAINER */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
        {/* LEFT CONTENT */}
        <div className="max-w-xl">
          {/* TOP DECOR */}
          <div className="flex items-center gap-3 mb-4">
            <div className="h-[2px] w-10 bg-gray-300"></div>
            <div className="flex gap-2">
              <span className="w-2 h-2 bg-gradient-to-br from-[#0A2A4A] to-[#2C7CB0] border-[1.5px] border-[#1B3A6B] rotate-45"></span>
              <span className="w-2 h-2 bg-gradient-to-br from-[#0A2A4A] to-[#2C7CB0] border-[1.5px] border-[#1B3A6B] rotate-45"></span>
              <span className="w-2 h-2 bg-gradient-to-br from-[#0A2A4A] to-[#2C7CB0] border-[1.5px] border-[#1B3A6B] rotate-45"></span>
            </div>
            <div className="h-[2px] w-10 bg-gray-300"></div>
          </div>

          {/* HEADING */}
          <h2 className="text-3xl md:text-5xl font-medium text-black leading-tight mb-6">
            Our Mission
          </h2>

          {/* BOTTOM DECOR */}
          <div className="flex items-center gap-3 mb-10 md:mb-12">
            <div className="h-[2px] w-10 bg-gray-300"></div>
            <div className="flex gap-2">
              <span className="w-2 h-2 bg-gradient-to-br from-[#0A2A4A] to-[#2C7CB0] border-[1.5px] border-[#1B3A6B] rotate-45"></span>
              <span className="w-2 h-2 bg-gradient-to-br from-[#0A2A4A] to-[#2C7CB0] border-[1.5px] border-[#1B3A6B] rotate-45"></span>
              <span className="w-2 h-2 bg-gradient-to-br from-[#0A2A4A] to-[#2C7CB0] border-[1.5px] border-[#1B3A6B] rotate-45"></span>
            </div>
            <div className="h-[2px] w-10 bg-gray-300"></div>
          </div>

          {/* ITEMS */}
          <div className="space-y-10 md:space-y-12">
            {/* ITEM */}
            <div className="flex items-start gap-4 md:gap-5">
              <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-gray-300 rotate-45 rounded-lg shrink-0">
                <span className="-rotate-45 text-[#4D4D4D]">
                  <Glasses className="h-6 w-6 md:h-10 md:w-10" />
                </span>
              </div>
              <div>
                <h4 className="font-semibold text-lg md:text-xl text-[#4D4D4D]">
                  Vision
                </h4>
                <p className="text-[#4D4D4D] text-md md:text-md font-normal leading-relaxed">
                  To establish MAYA Fish Firm as a trusted ornamental fish
                  breeding center recognized for quality fish production and
                  sustainable fish firming methods.
                </p>
              </div>
            </div>

            {/* ITEM */}
            <div className="flex items-start gap-4 md:gap-5">
              <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border border-gray-300 rotate-45 rounded-lg shrink-0">
                <span className="-rotate-45 text-[#4D4D4D]">
                  <FaEye className="h-6 w-6 md:h-10 md:w-10" />
                </span>
              </div>
              <div>
                <h4 className="font-semibold text-lg md:text-xl text-[#4D4D4D]">
                  Mission
                </h4>
                <p className="text-[#4D4D4D] text-md md:text-md font-normal leading-relaxed">
                  To breed healthy ornamental fish varieties while supporting
                  aquarium hobbyists and retailers with reliable fish supply and
                  responsible aquaculture practices.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE IMAGE (VISIBLE ONLY ON SMALL SCREENS) */}
        <div className="relative w-full h-[300px] md:hidden mt-6 rounded-xl overflow-hidden">
          <Image
            src="/missionvisionnew.png"
            alt="mission"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* DESKTOP IMAGE (UNCHANGED) */}
      <div className="hidden md:block absolute top-0 right-0 h-full w-[50%]">
        <Image
          src="/missionvisionnew.png"
          alt="mission"
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
}
