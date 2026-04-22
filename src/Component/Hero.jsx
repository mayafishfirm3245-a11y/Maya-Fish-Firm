"use client";
import { useEffect, useState } from "react";

const slides = [
  { image: "/bannerbg8.jpg" },
  {
    image:
      "https://i.pinimg.com/1200x/af/cf/44/afcf44863c43bd89f77adfc41611b32b.jpg",
  },
  {
    image:
      "https://i.pinimg.com/736x/4a/25/ee/4a25eef84b8b95ef436bb4aff9b14672.jpg",
  },
];

const slideContent = [
  {
    eyebrow: "Explore. Experience. Enjoy",
    line1bold: "Healthy Ornamental",
    line1thin: "Fish",
    line2bold: "Breeding",
    line2thin: "& Aquarium Supply",
    sub: "MAYA Fish Firm specializes in breeding vibrant and healthy ornamental fish varieties for aquariums, hobbyists, and aquarium retailers.",
  },
  {
    eyebrow: "Explore. Experience. Enjoy",
    line1bold: "Healthy Ornamental",
    line1thin: "Fish",
    line2bold: "Breeding",
    line2thin: "& Aquarium Supply",
    sub: "MAYA Fish Firm specializes in breeding vibrant and healthy ornamental fish varieties for aquariums, hobbyists, and aquarium retailers.",
  },
  {
    eyebrow: "Explore. Experience. Enjoy",
    line1bold: "Healthy Ornamental",
    line1thin: "Fish",
    line2bold: "Breeding",
    line2thin: "& Aquarium Supply",
    sub: "MAYA Fish Firm specializes in breeding vibrant and healthy ornamental fish varieties for aquariums, hobbyists, and aquarium retailers.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((p) => (p + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [total]);

  const goTo = (idx) => {
    if (idx === current) return;
    setCurrent(idx);
  };

  const c = slideContent[current];

  return (
    <>
      {/* Only keyframe animations and Google Fonts — impossible to do in pure Tailwind */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400&display=swap');

        @keyframes fillBar {
          from { width: 0%; }
          to   { width: 100%; }
        }

        .hv-dot-active::after {
          content: '';
          position: absolute;
          top: 0; left: 0;
          height: 100%;
          background: rgba(255,255,255,0.9);
          border-radius: 2px;
          animation: fillBar 6s linear forwards;
        }
      `}</style>

      {/* Wrapper */}
      <section
        className="relative w-full overflow-hidden bg-[#020c18] rounded-b-[50px] font-serif"
        style={{
          height: "100vh",
          minHeight: "620px",
        }}
      >
        {/* Slides */}
        {slides.map((s, i) => (
          <div
            key={`slide-${i}`}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1200ms] ease-in-out will-change-[opacity] ${
              i === current ? "opacity-100 z-[1]" : "opacity-0 z-0"
            }`}
            style={{ backgroundImage: `url('${s.image}')` }}
          />
        ))}

        {/* Premium overlay */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/40 via-black/[0.15] to-black/40 pointer-events-none" />

        {/* Left arrow */}
        <button
          className="absolute top-1/2 -translate-y-1/2 left-[1.8rem] z-20 w-11 h-11 rounded-full border border-white/[0.22] bg-black/[0.28] backdrop-blur-[8px] flex items-center justify-center cursor-pointer transition-all duration-200 hover:border-white/55 hover:bg-black/45 hover:scale-[1.08] max-sm:left-[0.6rem] max-sm:w-9 max-sm:h-9"
          onClick={() => goTo((current - 1 + total) % total)}
          aria-label="Previous"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Right arrow */}
        <button
          className="absolute top-1/2 -translate-y-1/2 right-[1.8rem] z-20 w-11 h-11 rounded-full border border-white/[0.22] bg-black/[0.28] backdrop-blur-[8px] flex items-center justify-center cursor-pointer transition-all duration-200 hover:border-white/55 hover:bg-black/45 hover:scale-[1.08] max-sm:right-[0.6rem] max-sm:w-9 max-sm:h-9"
          onClick={() => goTo((current + 1) % total)}
          aria-label="Next"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* Content */}
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center"
          style={{ padding: "76px 2rem 76px" }}
        >
          {/* Eyebrow */}
          <p className="text-[11px] font-serif font-medium tracking-[2px] text-white/[0.72] uppercase m-0 mb-[1.8rem] max-sm:text-[9px] max-sm:tracking-[2px] max-sm:mb-4">
            {c.eyebrow}
          </p>

          {/* Headline */}
          <h1 className="m-0 w-full font-serif max-w-[840px] max-sm:max-w-full">
            {/* Line 1 */}
            <span className="block leading-[1.55] pb-[0.03em]">
              <span
                className="font-bold font-serif text-white inline"
                style={{
                  fontSize: "clamp(2rem, 3.8vw, 3.8rem)",
                  letterSpacing: "-0.028em",
                  lineHeight: 1.18,
                }}
              >
                {c.line1bold}
              </span>
              <span
                className="font-light font-serif text-white/70 inline ml-[0.17em]"
                style={{
                  fontSize: "clamp(2rem, 3.8vw, 3.8rem)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.18,
                }}
              >
                {c.line1thin}
              </span>
            </span>

            {/* Line 2 */}
            <span className="block leading-[1.55] pb-[0.03em] mt-[0.28em] max-sm:mt-[0.2em]">
              <span
                className="font-bold font-serif text-white inline"
                style={{
                  fontSize: "clamp(2rem, 3.8vw, 3.8rem)",
                  letterSpacing: "-0.028em",
                  lineHeight: 1.18,
                }}
              >
                {c.line2bold}
              </span>
              <span
                className="font-light font-serif text-white/70 inline ml-[0.17em]"
                style={{
                  fontSize: "clamp(1.75rem, 3.6vw, 3.4rem)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.18,
                }}
              >
                {c.line2thin}
              </span>
            </span>
          </h1>

          {/* Sub */}
          <p
            className="mt-8 mx-auto max-w-[580px] font-serif font-medium leading-[1.88] text-white tracking-[0.01em] max-sm:max-w-[90%] max-sm:mt-[1.1rem]"
            style={{
              fontSize: "clamp(1rem, 0.88vw, 1.2rem)",
            }}
          >
            {c.sub}
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex gap-[13px] items-center justify-center flex-wrap max-sm:mt-6 max-sm:gap-2">
            <a
              href="/contact"
              className="group inline-flex items-center justify-center font-serif gap-[10px] rounded-[50px] no-underline transition-all duration-300 backdrop-blur-[4px] hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.12]"
              style={{
                padding: "4px 10px 4px 20px",
                minHeight: "42px",
                minWidth: "160px",
                border: "1.5px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.06)",
                fontSize: "10.5px",
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.75)",
              }}
            >
              {/* Text */}
              <span className="font-bold text-white mr-3 py-3 whitespace-nowrap">
                Contact Us
              </span>

              {/* Animated Arrow Circle */}
              <span className="relative w-[34px] h-[34px] rounded-full bg-white flex items-center justify-center overflow-hidden">
                {/* Arrow 1 (default) */}
                <svg
                  className="absolute transition-all duration-300 group-hover:translate-x-6 group-hover:-translate-y-6"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M7 17L17 7M17 7H7M17 7v10"
                    stroke="#000000"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Arrow 2 (comes in on hover) */}
                <svg
                  className="absolute -translate-x-6 translate-y-6 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M7 17L17 7M17 7H7M17 7v10"
                    stroke="#000000"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>
        </div>

        {/* Dots */}
        <div className="absolute bottom-[2.2rem] left-1/2 -translate-x-1/2 z-20 flex items-center gap-[9px]">
          {slides.map((_, i) => (
            <div
              key={i}
              onClick={() => goTo(i)}
              className={`relative overflow-hidden w-9 h-[2.5px] rounded-[2px] cursor-pointer ${
                i === current ? "bg-white/[0.12] hv-dot-active" : "bg-white/20"
              }`}
            />
          ))}
        </div>
      </section>
    </>
  );
}
