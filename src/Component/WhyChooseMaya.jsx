"use client";

import { useState, useEffect, useRef } from "react";
import {
  ShieldCheck,
  Clock,
  BadgeDollarSign,
  HeadphonesIcon,
} from "lucide-react";

/* ── minimal keyframes only (impossible in Tailwind) ── */
const ANIM = `
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,700&display=swap');

  @keyframes wcu-up   { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  @keyframes wcu-left { from{opacity:0;transform:translateX(-32px)} to{opacity:1;transform:translateX(0)} }
  @keyframes wcu-scX  { from{transform:scaleX(0)} to{transform:scaleX(1)} }
  @keyframes wcu-in   { from{opacity:0} to{opacity:1} }
  @keyframes wcu-lineY{ from{transform:scaleY(0)} to{transform:scaleY(1)} }

  .wcu-label-on { animation: wcu-up   0.55s 0.08s cubic-bezier(0.16,1,0.3,1) both; }
  .wcu-bar-on   { animation: wcu-scX  0.38s 0.12s ease both; transform-origin:left; }
  .wcu-h-on     { animation: wcu-left 0.70s 0.16s cubic-bezier(0.16,1,0.3,1) both; }
  .wcu-sub-on   { animation: wcu-up   0.60s 0.26s cubic-bezier(0.16,1,0.3,1) both; }
  .wcu-img-on   { animation: wcu-in   0.90s 0.20s ease both; }
  .wcu-f0-on    { animation: wcu-up   0.60s 0.18s cubic-bezier(0.16,1,0.3,1) both; }
  .wcu-f1-on    { animation: wcu-up   0.60s 0.30s cubic-bezier(0.16,1,0.3,1) both; }
  .wcu-f2-on    { animation: wcu-up   0.60s 0.42s cubic-bezier(0.16,1,0.3,1) both; }
  .wcu-f3-on    { animation: wcu-up   0.60s 0.54s cubic-bezier(0.16,1,0.3,1) both; }
  .wcu-spine-on { animation: wcu-lineY 0.65s 0.22s cubic-bezier(0.16,1,0.3,1) both; transform-origin:top; }

  /* progress bar fill on hover */
  .wcu-progress { width:0; transition: width 0.55s cubic-bezier(0.16,1,0.3,1); }
  .wcu-row:hover .wcu-progress { width:100%; }

  /* icon bg lift */
  .wcu-icon-wrap {
    transition: background 0.28s ease, border-color 0.28s ease, transform 0.28s ease;
  }
  .wcu-row:hover .wcu-icon-wrap {
    background: #0A2A4A;
    border-color: #0A2A4A;
    transform: scale(1.08);
  }
  .wcu-row:hover .wcu-icon-wrap svg { stroke: #fff; }

  /* number slide */
  .wcu-num {
    transition: color 0.25s ease, transform 0.25s ease;
  }
  .wcu-row:hover .wcu-num { color: #0A2A4A; transform: translateX(3px); }

  /* row border accent */
  .wcu-row {
    transition: background 0.25s ease;
  }
  .wcu-row:hover { background: #F7FAFD; }

  /* ── RESPONSIVE LAYOUT ── */

  /* Mobile default: single column */
  .wcu-grid {
    grid-template-columns: 1fr;
  }
  .wcu-left-col {
    border-right: none;
    border-bottom: 1px solid #E8EEF4;
  }
  .wcu-header-block {
    padding: 48px 24px 32px;
  }
  .wcu-img-block {
    min-height: 220px;
    max-height: 220px;
  }
  .wcu-feature-row {
    padding: 28px 24px;
  }
  .wcu-cta-strip {
    padding: 24px;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  /* Tablet (600px+): slightly more breathing room */
  @media (min-width: 600px) {
    .wcu-header-block {
      padding: 56px 40px 36px;
    }
    .wcu-img-block {
      min-height: 240px;
      max-height: 240px;
    }
    .wcu-feature-row {
      padding: 32px 40px;
    }
    .wcu-cta-strip {
      padding: 28px 40px;
      flex-direction: row;
      align-items: center;
      gap: 0;
    }
  }

  /* Desktop (900px+): restore original 2-col layout exactly */
  @media (min-width: 900px) {
    .wcu-grid {
      grid-template-columns: 1fr 1fr;
    }
    .wcu-left-col {
      border-right: 1px solid #E8EEF4;
      border-bottom: none;
    }
    .wcu-header-block {
      padding: 80px 56px 40px;
    }
    .wcu-img-block {
      min-height: 180px;
      max-height: none;
      flex: 1;
    }
    .wcu-feature-row {
      padding: 40px 56px;
    }
    .wcu-cta-strip {
      padding: 32px 56px;
      flex-direction: row;
      align-items: center;
      gap: 16px;
    }
  }

  @media (prefers-reduced-motion:reduce) {
    *,*::before,*::after { animation-duration:0.01ms !important; transition-duration:0.01ms !important; }
  }
`;

/* ── scroll reveal ── */
function useReveal(threshold = 0.07) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, on];
}

/* ── data ── */
const FEATURES = [
  {
    num: "01",
    title: "Quality Service",
    desc: "Healthy, vibrant fish through responsible breeding practices every specimen meets our strict quality standards before leaving the firm.",
    Icon: ShieldCheck,
  },
  {
    num: "02",
    title: "On-time Delivery",
    desc: "Reliable, climate controlled logistics for hobbyists, retailers, and bulk buyers complete safety and freshness, every time.",
    Icon: Clock,
  },
  {
    num: "03",
    title: "Affordable Pricing",
    desc: "Premium-quality fish at competitive prices with fully transparent pricing. No hidden costs, no surprises.",
    Icon: BadgeDollarSign,
  },
  {
    num: "04",
    title: "Customer Support",
    desc: "Expert guidance on fish care, feeding, and aquarium maintenance from our 15+ year experienced team, always on call.",
    Icon: HeadphonesIcon,
  },
];

const ANIM_CLASSES = ["wcu-f0-on", "wcu-f1-on", "wcu-f2-on", "wcu-f3-on"];

export default function WhyChooseUs() {
  const [secRef, secOn] = useReveal(0.07);

  return (
    <>
      <style>{ANIM}</style>

      <section
        ref={secRef}
        className="font-serif bg-white w-full overflow-hidden relative xl:mb-20 lg:mb-10"
      >
        {/* subtle grid texture */}
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(10,42,74,1) 1px,transparent 1px),linear-gradient(90deg,rgba(10,42,74,1) 1px,transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* ── TWO-COLUMN LAYOUT ── */}
        <div className="wcu-grid relative z-10 grid">
          {/* ══ LEFT — header + image ══ */}
          <div className="wcu-left-col flex flex-col">
            {/* header block */}
            <div className="wcu-header-block border-b border-[#E8EEF4]">
              {/* eyebrow */}
              <div
                className={`flex items-center gap-3 mb-6 ${secOn ? "wcu-label-on" : "opacity-0"}`}
              >
                <span className="text-[12px] font-black tracking-[4px] text-[#0a0a0a] uppercase">
                  Why Choose us
                </span>
              </div>

              {/* heading */}
              <h2 className="text-3xl md:text-5xl font-semibold text-black leading-tight">
                The Standard <br />
                <em className="not-italic text-[#1B3D6F]">of Excellence</em>
              </h2>

              {/* body */}
              <p className="text-[#4D4D4D] text-md font-normal leading-relaxed mb-5 md:mb-6">
                We deliver premium-quality fish, reliable service, and expert
                support for every aquarium need built on 15+ years of trust.
              </p>
            </div>

            {/* image block */}
            <div
              className={`wcu-img-block relative overflow-hidden ${secOn ? "wcu-img-on" : "opacity-0"}`}
            >
              <img
                src="https://i.pinimg.com/1200x/fd/e4/70/fde470b40c5fa2b7793f35d6bfd38b2c.jpg"
                alt="MAYA Fish Firm"
                className="w-full h-full object-cover object-center"
              />
              {/* bottom gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top,rgba(10,42,74,0.82) 0%,rgba(10,42,74,0.18) 55%,transparent 100%)",
                }}
              />
            </div>
          </div>

          {/* ══ RIGHT — feature rows ══ */}
          <div className="flex flex-col divide-y divide-[#E8EEF4]">
            {FEATURES.map((f, i) => (
              <div
                key={f.num}
                className={`wcu-feature-row wcu-row flex items-start gap-6 cursor-default ${secOn ? ANIM_CLASSES[i] : "opacity-0"}`}
              >
                {/* left spine — number + vertical line */}
                <div
                  className="flex flex-col items-center flex-shrink-0 pt-1"
                  style={{ width: 32 }}
                >
                  <span className="wcu-num font-black text-[11px] tracking-[2px] text-[#C2D4E2] leading-none mb-2">
                    {f.num}
                  </span>
                  {i < FEATURES.length - 1 && (
                    <div
                      className={`w-px bg-[#E8EEF4] mt-1 ${secOn ? "wcu-spine-on" : "opacity-0"}`}
                      style={{ height: 48 }}
                    />
                  )}
                </div>

                {/* icon */}
                <div
                  className="wcu-icon-wrap flex-shrink-0 flex items-center justify-center border border-[#E0ECF5] bg-[#F4F8FC]"
                  style={{ width: 48, height: 48, borderRadius: 2 }}
                >
                  <f.Icon size={20} strokeWidth={1.6} color="#2C7CB0" />
                </div>

                {/* text */}
                <div className="flex-1 min-w-0">
                  {/* title row */}
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <h3 className="m-0 text-[16px] font-bold text-[#0A2A4A] leading-snug tracking-[-0.015em]">
                      {f.title}
                    </h3>
                    {/* progress line */}
                    <div className="flex-1 h-px bg-[#E8EEF4] overflow-hidden max-w-[80px]">
                      <div className="wcu-progress h-full bg-[#2C7CB0]" />
                    </div>
                  </div>

                  <p className="m-0 text-[13.5px] font-medium text-[#4D6A85] leading-[1.75]">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* bottom CTA strip */}
            <div className="wcu-cta-strip bg-[#F7FAFD] flex items-center justify-between gap-4">
              <p className="m-0 text-[11px] font-semibold tracking-[1px] uppercase text-[#C2D4E2]">
                Ready to start your aquarium journey?
              </p>

              <a
                href="/contact"
                className="group relative overflow-hidden inline-flex items-center gap-2 px-4 py-2 bg-[#0A2A4A] text-white text-[8px] font-black tracking-[2.5px] uppercase no-underline border-[1.5px] border-[#0A2A4A] transition-all duration-300 hover:-translate-y-[2px]"
              >
                {/* Text */}
                <span className="relative z-10">Get In Touch</span>

                {/* Animated Arrow */}
                <span className="relative z-10 w-5 h-5 flex items-center justify-center overflow-hidden">
                  {/* Arrow 1 */}
                  <span className="absolute transition-all duration-300 group-hover:translate-x-4 group-hover:-translate-y-4">
                    →
                  </span>

                  {/* Arrow 2 */}
                  <span className="absolute -translate-x-4 translate-y-4 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0">
                    →
                  </span>
                </span>

                {/* Hover Fill */}
                <span className="absolute inset-0 bg-[#2C7CB0] translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)]" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
