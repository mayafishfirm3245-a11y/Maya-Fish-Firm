"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────
   KEYFRAMES
───────────────────────────────────────── */
const KEYFRAMES = `
  @keyframes ma-revImg   { from{clip-path:inset(100% 0 0 0)} to{clip-path:inset(0% 0 0 0)} }
  @keyframes ma-fadeUp   { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes ma-fadeIn   { from{opacity:0} to{opacity:1} }
  @keyframes ma-scaleX   { from{transform:scaleX(0)} to{transform:scaleX(1)} }
  @keyframes ma-scaleY   { from{transform:scaleY(0)} to{transform:scaleY(1)} }

  .ma-img-on      { animation: ma-revImg 1.1s cubic-bezier(0.77,0,0.18,1) 0.15s forwards; }
  .ma-spine-on    { animation: ma-scaleY 0.7s 0.2s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-eyebrow-on  { animation: ma-fadeUp 0.5s 0.3s ease forwards; }
  .ma-bar-on      { animation: ma-scaleX 0.4s 0.28s ease forwards; }
  .ma-h1-on       { animation: ma-fadeUp 0.75s 0.40s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-h2-on       { animation: ma-fadeUp 0.75s 0.52s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-h3-on       { animation: ma-fadeUp 0.75s 0.64s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-h4-on       { animation: ma-fadeUp 0.75s 0.76s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-rule-on     { animation: ma-scaleX 0.5s 0.65s ease forwards; }
  .ma-body-on     { animation: ma-fadeUp 0.65s 0.72s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-tag1-on     { animation: ma-fadeUp 0.45s 0.82s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-tag2-on     { animation: ma-fadeUp 0.45s 0.90s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-tag3-on     { animation: ma-fadeUp 0.45s 0.98s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-st1-on      { animation: ma-fadeUp 0.55s 1.00s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-st2-on      { animation: ma-fadeUp 0.55s 1.10s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-st3-on      { animation: ma-fadeUp 0.55s 1.20s cubic-bezier(0.16,1,0.3,1) forwards; }
  .ma-imgtag-on   { animation: ma-fadeIn 0.5s 1.1s ease forwards; }
  .ma-secnum-on   { animation: ma-fadeIn 0.5s 1.0s ease forwards; }

  /* ── Responsive grid layout ── */

  /* Mobile: spine + stacked content */
  .ma-grid {
    display: grid;
    grid-template-columns: 48px 1fr;
    grid-template-rows: 300px auto auto;
    min-height: unset;
  }
  .ma-col-spine { grid-column: 1; grid-row: 1 / 4; }
  .ma-col-img   { grid-column: 2; grid-row: 1; }
  .ma-col-head  { grid-column: 2; grid-row: 2; padding: 28px 20px 20px; }
  .ma-col-body  { grid-column: 2; grid-row: 3; padding: 20px 20px 36px; }

  /* Desktop (≥ 860px): original 3-col layout — untouched */
  @media (min-width: 680px) {
    .ma-grid {
      grid-template-columns: 80px 1fr 1fr;
      grid-template-rows: auto;
      max-height: 680px;
    }
    .ma-col-spine { grid-column: 1; grid-row: 1 / 3; }
    .ma-col-img   { grid-column: 2; grid-row: 1 / 3; }
    .ma-col-head  { grid-column: 3; grid-row: 1; padding: 32px 32px 32px; }
    .ma-col-body  { grid-column: 3; grid-row: 2; padding: 0 32px 32px; }
  }

  @media (prefers-reduced-motion: reduce) {
    *,*::before,*::after { animation-duration:0.01ms !important; transition-duration:0.01ms !important; }
  }
`;

/* ─────────────────────────────────────────
   SCROLL REVEAL HOOK
───────────────────────────────────────── */
function useScrollReveal(threshold = 0.06) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ─────────────────────────────────────────
   ANIMATED COUNTER
───────────────────────────────────────── */
function Counter({ target, suffix = "" }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const dur = 2000;
          const startTime = performance.now();
          const tick = (now) => {
            const p = Math.min((now - startTime) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(ease * target));
            if (p < 1) requestAnimationFrame(tick);
            else setValue(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

/* ─────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────── */
export default function AboutSection() {
  const [ref, visible] = useScrollReveal(0.06);

  return (
    <>
      <style>{KEYFRAMES}</style>

      <section
        ref={ref}
        className=" font-serif mt-10 bg-white w-full overflow-hidden"
      >
        {/* font-['Montserrat',sans-serif] */}
        {/* ── Responsive grid ── */}
        <div className="ma-grid">
          {/* ══ COL 1 — Numbered spine ══ */}
          <div className="ma-col-spine flex flex-col items-center py-12 border-r border-[#e8e8e8] relative gap-0">
            {/* animated line */}
            <div
              className={`w-px bg-[#0a0a0a] my-5 opacity-0 ${visible ? "ma-spine-on" : ""}`}
              style={{ height: 60, transformOrigin: "top" }}
            />
            <span
              className="text-[12px] font-black tracking-[4px] text-[#0a0a0a] uppercase"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              About
            </span>
          </div>

          {/* ══ COL 2 — Image ══ */}
          <div className="ma-col-img relative mt-45 md:mt-60 mb-100 lg:mb-0 lg:mt-0  flex items-center">
            <div className="relative w-full flex items-start justify-center">
              <div className="relative w-[260px] sm:w-[320px] md:w-[380px] lg:w-[420px]">
                <div
                  className="absolute 
          top-[20px] left-1/2 translate-x-1 sm:translate-x-6 md:translate-x-8
          sm:top-[-30px] md:top-[80px] lg:top-[120px] 
          lg:left-[60%] 
          w-[140px] h-[140px] 
          sm:w-[180px] sm:h-[180px] 
          md:w-[220px] md:h-[220px] 
          z-0"
                >
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <defs>
                      <linearGradient
                        id="ringGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#1e40af" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      stroke="url(#ringGradient)"
                      strokeWidth="22"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div
                  className="relative 
            md:w-[350px] w-[220px] sm:w-[300px] lg:left-[-30px]
            h-[250px] sm:h-[320px] md:h-[400px] lg:h-[440px] 
           rounded-2px overflow-hidden shadow-xl z-10"
                >
                  <Image
                    src="/s3.png"
                    alt="Team"
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />

                </div>

                <div
                  className="absolute 
            bottom-[-20px] right-[-10px] sm:bottom-[-30px] sm:right-[-20px] md:right-[-30px] md:bottom-[-45px] w-[140px] h-[180px] sm:w-[180px] sm:h-[220px] md:w-[220px] md:h-[260px] rounded-2px overflow-hidden shadow-2xl border-4 border-white z-20"
                >
                  <Image
                    src="/s1.png"
                    alt="Preview"
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* ══ COL 3 TOP — Heading block ══ */}
          <div className="ma-col-head flex flex-col justify-end border-b border-[#e8e8e8] relative">
            {/* Eyebrow */}
            <div
              className={`flex items-center gap-3 mb-6 opacity-0 ${visible ? "ma-eyebrow-on" : ""
                }`}
            >
              <div
                className={`h-px bg-[#0a0a0a] opacity-0 ${visible ? "ma-bar-on" : ""}`}
                style={{ width: 22, transformOrigin: "left" }}
              />
            </div>

            {/* Heading — 4 lines, mixed weight */}
            <div>
              <span
                className={`block overflow-hidden opacity-0 ${visible ? "ma-h1-on" : ""}`}
              >
                <h2 className="text-3xl md:text-5xl font-semibold text-black leading-tight">
                  Discover <br />
                  <em className="not-italic text-[#0A2A4A]">the Passion for</em>
                </h2>

                <span
                  className="block font-black text-[#0a0a0a] leading-[1.04] tracking-[-0.04em]"
                  style={{ fontSize: "clamp(1.9rem, 2.8vw, 2.7rem)" }}
                ></span>
              </span>
              <span
                className={`block overflow-hidden opacity-0 ${visible ? "ma-h2-on" : ""}`}
              >
                <span
                  className="block font-light text-[#aaa] leading-[1.04] tracking-[-0.02em]"
                  style={{ fontSize: "clamp(1.9rem, 2.8vw, 2.7rem)" }}
                >
                  healthy and vibrant
                </span>
              </span>
              <span
                className={`block overflow-hidden opacity-0 ${visible ? "ma-h3-on" : ""}`}
              >
                {/* <span
                  className="text-3xl md:text-5xl font-semibold text-black leading-tight"
                  style={{ fontSize: "clamp(1.9rem, 2.8vw, 2.7rem)" }}
                >
                  ornamental fish.
                </span> */}
              </span>
              <span
                className={`block overflow-hidden opacity-0 ${visible ? "ma-h4-on" : ""}`}
              >
                <span
                  className="text-3xl md:text-5xl font-semibold leading-tight text-[#1B3D6F]"
                  style={{ fontSize: "clamp(1.9rem, 2.8vw, 2.7rem)" }}
                >
                  ornamental fish breeding.
                </span>
              </span>
            </div>
          </div>

          {/* ══ COL 3 BOTTOM — Body + stats ══ */}
          <div className="ma-col-body flex flex-col justify-between">
            <div>
              {/* short rule */}
              <div
                className={`h-px bg-[#0a0a0a] mb-7 opacity-0 ${visible ? "ma-rule-on" : ""}`}
                style={{ width: 36, transformOrigin: "left" }}
              />

              {/* Body text */}
              <p className="text-[#4D4D4D] text-md md:text-md font-medium leading-relaxed mb-5 md:mb-6">
                MAYA Fish Firm is an ornamental fish breeding firm focused on
                producing healthy and colorful aquarium fish varieties. Our firm
                follows responsible aquaculture practices including proper
                breeding techniques, balanced nutrition, and water quality
                management to ensure strong fish growth and survival.
              </p>

              {/* Tag pills */}
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  ["Tropical Fish Breeding", "ma-tag1-on"],
                  ["Aquarium Supply Experts", "ma-tag2-on"],
                  ["10+ Years Experience", "ma-tag3-on"],
                ].map(([label, cls]) => (
                  <span
                    key={label}
                    className={`text-[8px] font-bold tracking-[2.5px] uppercase px-3 py-[7px] border border-[#ddd] text-[#0a0a0a] bg-white opacity-0 ${visible ? cls : ""
                      }`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 border-t border-[#e8e8e8]">
              {[
                {
                  target: 50,
                  suffix: "+",
                  label: "Fish Varieties",
                  cls: "ma-st1-on",
                },
                {
                  target: 25,
                  suffix: "+",
                  label: "Retail Partners",
                  cls: "ma-st2-on",
                },
                {
                  target: 97,
                  suffix: "%",
                  label: "Healthy Fish Rate",
                  cls: "ma-st3-on",
                },
              ].map(({ target, suffix, label, cls }, i) => (
                <div
                  key={label}
                  className={`pt-5 relative opacity-0 ${visible ? cls : ""} ${i < 2 ? "pr-5 border-r border-[#e8e8e8] mr-5" : ""
                    }`}
                >
                  <div
                    className="font-black text-[#0a0a0a] font-light leading-none tracking-[-0.05em] mb-[6px]"
                    style={{ fontSize: "clamp(1.55rem, 2.2vw, 1.9rem)" }}
                  >
                    <Counter target={target} suffix={suffix} />
                  </div>
                  <div className="text-[8px] font-semibold tracking-[2.5px] uppercase text-[#bbb]">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
