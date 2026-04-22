"use client";

import { ArrowUpRight, Phone } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="bg-white font-serif py-12 md:py-15 px-5 md:px-12 lg:px-20">
      {/* TOP CONTENT */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 md:gap-12 items-start">
        {/* LEFT */}
        <div>
          <p className="text-gray-600 text-sm md:text-md font-semibold mb-4">
            About Maya Fish Firm
          </p>

          <h2 className="text-3xl md:text-5xl font-medium text-black leading-tight">
            Experienced <br />
            fish firming and <br />
            aquaculture practices.
          </h2>
        </div>

        {/* RIGHT */}
        <div>
          <p className="text-[#4D4D4D] text-md md:text-md font-normal leading-relaxed mb-5 md:mb-6">
            MAYA Fish Firm is an ornamental fish breeding firm dedicated to
            producing vibrant and healthy aquarium fish varieties. Our firm
            focuses on responsible aquaculture practices including proper water
            quality management, balanced fish nutrition, and scientific breeding
            techniques.
          </p>

          <p className="text-[#4D4D4D] text-md md:text-md font-normal leading-relaxed mb-5 md:mb-6">
            The growing demand for aquarium fish has created opportunities for
            sustainable fish firming, and MAYA Fish Firm aims to contribute to
            this industry by providing reliable fish supply for aquarium
            hobbyists, retailers, and pet stores.
          </p>

          <div className="border-t border-gray-200 my-5 md:my-6" />

          {/* BUTTON + CALL */}
          <div className="flex flex-row items-center gap-2 md:gap-4">
            {/* BUTTON */}
            <a
              href="/service"
              className="group flex items-center justify-between gap-1 bg-gradient-to-br from-[#0A2A4A] to-[rgb(44,124,176)] border-[1.5px] border-[#1B3A6B] text-white h-12 sm:h-10 w-1/2 sm:w-auto px-3 md:px-7 py-1 md:py-[6px] rounded-2px text-xs sm:text-sm font-medium transition-all duration-300 hover:scale-[1.02]"
            >
              Discover more
              <span className="w-7 h-7 sm:w-6 sm:h-8 flex items-center justify-center rounded-2px text-white">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="transition-transform duration-300 group-hover:rotate-45"
                >
                  <path
                    d="M7 17L17 7M17 7H7M17 7v10"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="[stroke-dashoffset:40] transition-all duration-500 ease-out group-hover:[stroke-dashoffset:0]"
                  />
                </svg>
              </span>
            </a>

            {/* CALL */}
            <div className="flex items-center gap-2 w-1/2 sm:w-auto">
              <div className="w-8 h-8 md:w-8 md:h-8 flex items-center justify-center rounded-full border border-gray-300">
                <Phone size={16} />
              </div>
              <div>
                <p className="font-semibold text-xs sm:text-sm text-[#4D4D4D] leading-tight">
                  We're here. Call us.
                </p>
                <p className="text-[#4D4D4D] text-[10px] sm:text-xs leading-tight">
                  +91 8056142174
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CARDS */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mt-12 md:mt-16">
        {/* CARD 1 */}
        <div className="relative rounded-xs border-3 border-[#292929] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.2)] group bg-black active:scale-95 transition">
          <div className="h-64 md:h-80">
            <img
              src="https://plus.unsplash.com/premium_photo-1710628274720-3e7eaf000cc1?q=80&w=1170&auto=format&fit=crop"
              alt="Aquaculture"
              className="w-full h-full object-cover object-[center_top] group-hover:scale-105 transition duration-500"
            />
          </div>

          <div className="absolute bottom-0 left-0 w-full bg-[#292929]/80 px-5 md:px-6 pt-4 md:pt-5 pb-3 md:pb-4 rounded-t-3xl">
            <h3 className="text-white text-sm md:text-base font-semibold">
              Aquaculture Practices
            </h3>

            <p className="text-gray-400 text-xs md:text-sm mt-1 leading-relaxed">
              Water quality, balanced nutrition, and scientific breeding
              breeding.
            </p>

            <div className="flex justify-between items-end mt-3 md:mt-4">
              <span className="text-gray-400 text-[10px] md:text-xs">
                Expert Care
              </span>
            </div>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="relative rounded-xs border-3 border-[#292929] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.2)] group bg-black active:scale-95 transition">
          <div className="h-64 md:h-80">
            <img
              src="https://images.unsplash.com/photo-1607629194620-a9726803827c?q=80&w=1170&auto=format&fit=crop"
              alt="Sustainable"
              className="w-full h-full object-cover object-[center_top] group-hover:scale-105 transition duration-500"
            />
          </div>

          <div className="absolute bottom-0 left-0 w-full bg-[#292929]/75 px-5 md:px-6 pt-4 md:pt-5 pb-3 md:pb-4 rounded-t-3xl">
            <h3 className="text-white text-sm md:text-base font-semibold">
              Sustainable Fish Firming
            </h3>

            <p className="text-gray-400 text-xs md:text-sm mt-1 leading-relaxed">
              Reliable and sustainable fish supply for growing aquarium demand.
            </p>

            <div className="flex justify-between items-end mt-3 md:mt-4">
              <span className="text-gray-400 text-[10px] md:text-xs">
                Eco System
              </span>
            </div>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="relative rounded-xs border-3 border-[#292929] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.2)] group bg-black active:scale-95 transition">
          <div className="h-64 md:h-80">
            <img
              src="https://plus.unsplash.com/premium_photo-1722908886610-85956c1f55e6?q=80&w=1332&auto=format&fit=crop"
              alt="Breeding"
              className="w-full h-full object-cover object-[center_top] group-hover:scale-105 transition duration-500"
            />
          </div>

          <div className="absolute bottom-0 left-0 w-full bg-[#292929]/75 px-5 md:px-6 pt-4 md:pt-5 pb-3 md:pb-4 rounded-t-3xl">
            <h3 className="text-white text-sm md:text-base font-semibold">
              Fish Breeding Expertise
            </h3>

            <p className="text-gray-400 text-xs md:text-sm mt-1 leading-relaxed">
              Proven experience in breeding multiple ornamental fish varieties.
            </p>

            <div className="flex justify-between items-end mt-3 md:mt-4">
              <span className="text-gray-400 text-[10px] md:text-xs">
                Premium Quality
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
