"use client";
import { useState } from "react";

const faqs = [
  {
    question: "What fish varieties do you supply?",
    answer:
      "We supply Goldfish, Angel Fish, Guppies, and Fighter Fish, all maintained with good care and quality standards.",
  },
  {
    question: "Are your fish healthy and firm bred?",
    answer:
      "Yes, our fish are bred and maintained under proper aquaculture practices.",
  },
  {
    question: "Do you supply fish to aquarium shops?",
    answer:
      "Yes, we supply fish to retailers and aquarium hobbyists, ensuring regular supply and dependable service.",
  },
  {
    question: "Do you provide fish care guidance?",
    answer:
      "Yes, we provide basic guidance on aquarium fish care and maintenance.",
  },
  {
    question: "Do you deliver to my location?",
    answer:
      "We deliver across major cities. Contact us to confirm availability in your area.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="xl:px-18 xl:py-0 md:py-0 lg:px-0 py-0 mb-5 font-serif">
      <div className="grid md:grid-cols-2 min-h-[500px] overflow-hidden border border-gray-200">
        {/* LEFT — scenic image panel */}
        <div className="relative flex flex-col justify-end p-8 min-h-[300px]">
          <img
            src="https://i.pinimg.com/1200x/3d/77/f9/3d77f97d0cb71b68f30d5d3e44bdf217.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E3C]/90 via-[#0A1E3C]/40 to-transparent" />
          {/* Corner accent */}
          <div className="absolute top-4 right-4 w-9 h-9 border-t-[3px] border-r-[3px] border-[#4a9fd4] z-10" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight text-white">
              Frequently
              <br />
              Asked
              <br />
              Questions
            </h2>
          </div>
        </div>

        {/* RIGHT — FAQ list with water drop markers */}
        <div className="bg-white xl:px-7 xl:py-8 lg:px-0 lg:py-0 flex flex-col">
          <p className=" flex justify-center items-center text-xl p-4 uppercase tracking-widest mt-4 xl:mt-0 text-gray-400 mb-5">
            Everything about our fish &amp; services
          </p>
          <div className="flex flex-col divide-y divide-gray-100">
            {faqs.map((faq, i) => {
              const isOpen = activeIndex === i;
              return (
                <div
                  key={i}
                  className="flex gap-4 items-start py-2 cursor-pointer group"
                  onClick={() => setActiveIndex(isOpen ? null : i)}
                >
                  {/* Water drop SVG */}
                  <div className="relative w-24 h-20 flex-shrink-0 flex items-center justify-center xl:-translate-x-19 lg:-translate-x-19 md:-translate-x-12">
                    <svg
                      viewBox="0 0 38 46"
                      fill="none"
                      className="absolute inset-0 w-full h-full "
                    >
                      <path
                        d="M19 2 C19 2 4 18 4 28 C4 37 11 44 19 44 C27 44 34 37 34 28 C34 18 19 2 19 2Z"
                        fill={isOpen ? "#1a3a5c" : "#e8f1f8"}
                        stroke={isOpen ? "#1a3a5c" : "#b5d4f4"}
                        strokeWidth="1"
                      />
                    </svg>
                    <span
                      className={`relative z-10 text-xs font-medium ${
                        isOpen ? "text-white" : "text-[#4a9fd4]"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex-1 items-center xl:-translate-x-10 md:-translate-x-14 -translate-x-4 ">
                    <p
                      className={`xl:text-[18px] lg:[14px] font-semibold text-[#302f2f] leading-[1.3] m-0 tracking-[-0.015em]`}
                    >
                      {faq.question}
                    </p>
                    {isOpen && (
                      <p className="xl:text-[16px] lg:text-[14px] md:text-[14px] text-[14px] p-1 font-medium text-[#302f2f] leading-[1.3] m-0 tracking-[-0.015em] text-lg text-gray-500 leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
