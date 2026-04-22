"use client";

import { FaCertificate, FaFish, FaUsers, FaHandsHelping } from "react-icons/fa";

export default function ReliabilitySection() {
  const featuresLeft = [
    {
      icon: <FaFish />,
      title: "Professional Aquaculture",
      desc: "Scientific breeding, proper water quality, and balanced nutrition practices.",
    },
    {
      icon: <FaCertificate />,
      title: "Certified Experts",
      desc: "Trusted fish firming backed by proven techniques and experience.",
    },
  ];

  const featuresRight = [
    {
      icon: <FaUsers />,
      title: "Client-Focused Approach",
      desc: "We prioritize customer satisfaction with reliable support and service excellence.",
    },
    {
      icon: <FaHandsHelping />,
      title: "Quality Supply",
      desc: "Consistent delivery of healthy ornamental fish with strong after-sales support.",
    },
  ];

  return (
    <section className="py-0 xl:py-30 md:py-15 sm:py-15 xs:py-15 mb-10 md:mb-0 -mt-2 md:-mt-0 px-6 font-serif bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        {/* LEFT CONTENT */}
        <div>
          <p className="text-gray-600 text-md font-semibold mb-4">
            Why Choose Us?
          </p>
          <h2 className="text-4xl md:text-5xl font-medium text-black leading-tight">
            Why We Are Reliable
          </h2>

          <p className="text-[#4D4D4D] text-md font-semibold leading-relaxed max-w-lg mt-4 mb-6">
            At Maya Fish Firm, we focus on delivering high-quality ornamental
            fish through responsible aquaculture practices, ensuring
            sustainability, reliability, and customer satisfaction.
          </p>
        </div>

        {/* RIGHT CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 -gap-y-2 gap-x-10 relative">
          {/* VERTICAL DIVIDER */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-[1px] bg-[rgb(20,66,97)]"></div>

          {/* LEFT COLUMN */}
          <div className="space-y-8 -translate-y-10">
            {featuresLeft.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="text-[rgb(20,66,97)] text-3xl">{item.icon}</div>

                <div>
                  <h3 className="text-[#4D4D4D] text-md font-semibold leading-relaxed">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-md leading-relaxed">
                    {item.desc}
                  </p>

                  {/* LINE */}
                  <div className="mt-4 h-[1px] bg-[rgb(20,66,97)] w-full"></div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-10 translate-y-0 xl:translate-y-10 md:translate-y-10">
            {featuresRight.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="text-[rgb(20,66,97)]  text-3xl">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-[#4D4D4D] text-md font-semibold leading-relaxed">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-md leading-relaxed">
                    {item.desc}
                  </p>

                  {/* LINE */}
                  <div className="mt-4 h-[1px] bg-[rgb(20,66,97)] w-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
