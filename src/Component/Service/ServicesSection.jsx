"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const KEYFRAMES = `
  @keyframes waterFill {
    0% { width: 0%; }
    100% { width: 100%; }
  }
  .water-fill-bar {
    animation: waterFill 3000ms linear forwards;
  }
  @keyframes fadeSlideIn {
    0%   { opacity: 0; transform: translateY(18px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .content-enter {
    animation: fadeSlideIn 0.45s cubic-bezier(0.22,1,0.36,1) forwards;
  }
  @keyframes imageCardIn {
    0%   { opacity: 0; transform: scale(0.95) translateY(12px); }
    100% { opacity: 1; transform: scale(1) translateY(0); }
  }
  .image-card-enter {
    animation: imageCardIn 0.5s cubic-bezier(0.22,1,0.36,1) forwards;
  }
  .image-card-enter:nth-child(1) { animation-delay: 0.05s; }
  .image-card-enter:nth-child(2) { animation-delay: 0.13s; }
  .image-card-enter:nth-child(3) { animation-delay: 0.21s; }
`;

const INTERVAL = 3000;

const services = [
  {
    name: "Ornamental Fish Breeding",
    description: "Breeding healthy and vibrant aquarium fish varieties.",
    benefits: [
      "High quality fish with vibrant and attractive colors",
      "Strong survival rate and disease-resistant varieties",
      "Carefully monitored breeding environment",
    ],
    images: [
      "https://images.unsplash.com/photo-1602667269175-676d54bbbb90?q=80&w=1172&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1761565575110-69035b8440cb?q=80&w=1170&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580927083218-7d175817aba7?q=80&w=1170&auto=format&fit=crop",
    ],
  },
  {
    name: "Aquarium Fish Supply",
    description:
      "Supplying ornamental fish to aquarium retailers and hobbyists.",
    benefits: [
      "Reliable and consistent supply of fish stock",
      "Healthy, well-maintained and stress-free fish",
      "Wide variety of species available",
    ],
    images: [
      "https://images.unsplash.com/photo-1592312858392-c7b13a444d62?q=80&w=1282&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1671521793083-089f011e6d8d?q=80&w=1170&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1612361315311-0b78c018e329?q=80&w=1170&auto=format&fit=crop",
    ],
  },
  {
    name: "Fish Nutrition Support",
    description: "Guidance on proper feeding and fish care.",
    benefits: [
      "Customized feeding plans for different fish types",
      "Improved growth, color, and overall health",
      "Expert advice on maintaining balanced nutrition",
    ],
    images: [
      "https://images.unsplash.com/photo-1735053671646-c49644860f46?q=80&w=687&auto=format&fit=crop",
      "https://plus.unsplash.com/premium_photo-1757479571191-9722545d6ddd?q=80&w=1170&auto=format&fit=crop",
      "https://plus.unsplash.com/premium_photo-1757672144340-56ac27ccbf41?q=80&w=1025&auto=format&fit=crop",
    ],
  },
  {
    name: "Aquaculture Consultation",
    description: "Basic guidance for fish firming and aquarium management.",
    benefits: [
      "Professional guidance for efficient fish firming",
      "Improved water quality and ecosystem balance",
      "Better productivity with sustainable practices",
    ],
    images: [
      "https://plus.unsplash.com/premium_photo-1663011528844-0c1d7967d915?q=80&w=1170&auto=format&fit=crop",
      "https://plus.unsplash.com/premium_photo-1726718611218-8cee88fa1e92?q=80&w=824&auto=format&fit=crop",
      "https://plus.unsplash.com/premium_photo-1742240055116-8123710e5812?q=80&w=735&auto=format&fit=crop",
    ],
  },
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [fillKey, setFillKey] = useState(0);
  const timerRef = useRef(null);

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % services.length);
        setFillKey((k) => k + 1);
        setIsTransitioning(false);
      }, 350);
    }, INTERVAL);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const handleManualSwitch = (index) => {
    if (index === activeIndex) return;
    clearInterval(timerRef.current);
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(index);
      setFillKey((k) => k + 1);
      setIsTransitioning(false);
    }, 350);
    timerRef.current = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % services.length);
        setFillKey((k) => k + 1);
        setIsTransitioning(false);
      }, 500);
    }, INTERVAL);
  };

  const activeService = services[activeIndex];

  return (
    <>
      <style>{KEYFRAMES}</style>

      <section className="py-16 px-4 md:px-4 lg:px-4 font-serif bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-14">
          {/* ── LEFT SIDEBAR ── */}
          <div className="space-y-1">
            {services.map((service, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={index}
                  onClick={() => handleManualSwitch(index)}
                  className={`w-full text-left px-4 py-4  border transition-colors duration-300 flex justify-between items-center relative overflow-hidden
                    ${
                      isActive
                        ? "border-[#1B3A6B] text-white"
                        : "bg-gray-50 hover:bg-gray-100 text-[#4D4D4D] border-[#4D4D4D]/40"
                    }`}
                  style={{ isolation: "isolate" }}
                >
                  {/* Dark navy base when active */}
                  {isActive && (
                    <span
                      className="absolute inset-0 bg-[#ffffff]"
                      style={{ zIndex: 0 }}
                    />
                  )}

                  {/* Water fill overlay — lighter blue ripple */}
                  {isActive && (
                    <span
                      key={fillKey}
                      className="water-fill-bar absolute top-0 left-0 h-full"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(44,124,176,0.40) 0%, rgba(27,58,107,0.65) 100%)",
                        zIndex: 1,
                        borderRadius: "inherit",
                      }}
                    />
                  )}

                  <span className="relative z-10 font-medium text-sm">
                    {service.name}
                  </span>
                  <ArrowRight
                    size={18}
                    className={`relative z-10 transition-transform duration-300 ${isActive ? "translate-x-1" : ""}`}
                  />
                </button>
              );
            })}

            {/* HELP CARD */}
            <div className="mt-6  overflow-hidden relative text-white">
              <Image
                src="https://images.unsplash.com/photo-1573868380768-6586f9faf4c5?q=80&w=1170&auto=format&fit=crop"
                alt="Help"
                width={400}
                height={300}
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-[#0A2A4A]/60 flex flex-col justify-center items-center text-center p-6">
                <h3 className="text-white text-lg font-semibold mb-3 hover:text-[#2C7CB0] transition-colors">
                  Do You Need Any Help?
                </h3>
                <p className="text-white/90 text-sm mb-2 hover:text-[#2C7CB0] transition-colors">
                  +91 800 556 7789
                </p>
                <p className="text-white/80 text-xs mb-4 hover:text-[#2C7CB0] transition-colors">
                  info@mayafishfirm.com
                </p>
                <button className="border border-[#2C7CB0] hover:bg-[#2C7CB0]/30 text-white transition-colors px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-medium w-full sm:w-auto">
                  Contact Us
                </button>
              </div>
            </div>
          </div>

          {/* ── RIGHT CONTENT ── */}
          <div className="lg:col-span-2 space-y-8">
            <div
              key={`content-${activeIndex}`}
              className={`space-y-8 transition-opacity duration-300 ${isTransitioning ? "opacity-0" : "opacity-100"}`}
            >
              {/* TITLE */}
              <div className="content-enter">
                <h2 className="text-3xl md:text-4xl font-semibold text-[#0A2A4A] leading-tight">
                  {activeService.name}
                </h2>
                <p className="text-[#4D4D4D] text-md font-semibold leading-relaxed mb-5 md:mb-6">
                  {activeService.description}
                </p>
              </div>

              {/* BENEFITS */}
              <div
                className="content-enter"
                style={{ animationDelay: "0.08s" }}
              >
                <h3 className="font-semibold text-lg md:text-xl text-[#1B3A6B]">
                  Key Benefits
                </h3>
                <ul className="mt-2 space-y-2">
                  {activeService.benefits.map((benefit, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[#4D4D4D] text-sm leading-relaxed"
                    >
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-[#2C7CB0] flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* IMAGE CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {activeService.images.map((img, i) => (
                  <div
                    key={`${activeIndex}-${i}`}
                    className=" overflow-hidden image-card-enter opacity-0 ring-1 ring-[#1B3A6B]/10"
                  >
                    <Image
                      src={img}
                      alt="Service"
                      width={300}
                      height={200}
                      className="object-cover w-full h-40 hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>

              {/* WHY CHOOSE US */}
              <div
                className="content-enter translate-y-4 lg:-translate-y-5 md:-translate-y-0 sm:-translate-y-5 "
                style={{ animationDelay: "0.15s" }}
              >
                <h3 className="text-xl font-semibold text-[#0A2A4A]">
                  Why Choose Us?
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  We focus on delivering high-quality ornamental fish and expert
                  support to ensure the best outcomes for aquarium hobbyists and
                  commercial buyers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
