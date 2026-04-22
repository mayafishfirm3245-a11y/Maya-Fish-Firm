"use client";

export default function MissionVision() {
  return (
    <section className="py-24 px-6 bg-[#f7f9fc]">
      <div className="max-w-6xl mx-auto text-center">
        {/* HEADING */}
        <h2 className="text-4xl font-bold text-[#083B66] mb-20">
          Our Mission & Vision
        </h2>

        {/* WRAPPER */}
        <div className="relative">
          {/* CENTER LINE */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-[2px] bg-[#dbe7f2] -translate-x-1/2"></div>

          {/* ITEM 1 - MISSION */}
          <div className="grid md:grid-cols-2 items-center mb-20">
            {/* EMPTY LEFT */}
            <div></div>

            {/* RIGHT TEXT */}
            <div className="text-left md:pl-16">
              <h3 className="text-2xl font-semibold text-[#083B66] mb-3">
                Our Mission
              </h3>
              <p className="text-[#5b6f82] leading-relaxed max-w-md">
                Our mission is to provide top-quality ornamental fish ensuring
                healthy breeding and sustainable aquaculture practices.
              </p>
            </div>

            {/* CENTER CIRCLE */}
            <div className="absolute left-1/2 -translate-x-1/2 mt-[-40px] md:mt-0">
              <div className="w-20 h-20 rounded-full bg-[#2F6D8C] text-white flex items-center justify-center shadow-lg text-xl">
                🎯
              </div>
            </div>
          </div>

          {/* ITEM 2 - VISION */}
          <div className="grid md:grid-cols-2 items-center">
            {/* LEFT TEXT */}
            <div className="text-right md:pr-16">
              <h3 className="text-2xl font-semibold text-[#083B66] mb-3">
                Our Vision
              </h3>
              <p className="text-[#5b6f82] leading-relaxed max-w-md ml-auto">
                Our vision is to lead aquaculture with innovation and
                eco-friendly fish firming solutions.
              </p>
            </div>

            {/* EMPTY RIGHT */}
            <div></div>

            {/* CENTER CIRCLE */}
            <div className="absolute left-1/2 -translate-x-1/2 mt-[-40px] md:mt-0">
              <div className="w-20 h-20 rounded-full bg-[#E94B5E] text-white flex items-center justify-center shadow-lg text-xl">
                👁️
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
