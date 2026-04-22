"use client";

import { useEffect, useRef, useState } from "react";
import {
  Fish,
  Waves,
  Salad,
  Sprout,
  ArrowUpRight,
  MoveRight,
} from "lucide-react";

/* ─── only keyframe animations that can't be done in Tailwind ─── */
const ANIM = `
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900&display=swap');

  @keyframes fadeUp  { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  @keyframes scaleXL { from{transform:scaleX(0)} to{transform:scaleX(1)} }
  @keyframes fadeIn  { from{opacity:0} to{opacity:1} }

  .anim-hd  { animation: fadeUp  0.65s 0.10s cubic-bezier(0.16,1,0.3,1) both; }
  .anim-sub { animation: fadeUp  0.60s 0.22s cubic-bezier(0.16,1,0.3,1) both; }
  .anim-bar { animation: scaleXL 0.40s 0.14s ease both; transform-origin:left; }
  .anim-g0  { animation: fadeUp  0.70s 0.16s cubic-bezier(0.16,1,0.3,1) both; }
  .anim-g1  { animation: fadeUp  0.70s 0.26s cubic-bezier(0.16,1,0.3,1) both; }
  .anim-g2  { animation: fadeUp  0.70s 0.36s cubic-bezier(0.16,1,0.3,1) both; }
  .anim-g3  { animation: fadeUp  0.70s 0.46s cubic-bezier(0.16,1,0.3,1) both; }
  .anim-g4  { animation: fadeUp  0.70s 0.56s cubic-bezier(0.16,1,0.3,1) both; }
  .anim-cta { animation: fadeIn  0.55s 0.68s ease both; }

  /* hover-reveal desc */
  .ks-card:hover .card-desc { max-height: 140px; opacity: 1; }

  /* link reveal on hover */
  .ks-card:hover .card-link { opacity: 1; transform: translateY(0); }

  /* top accent bar on hover */
  .card-topbar {
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.38s ease;
  }
  .ks-card:hover .card-topbar { transform: scaleX(1); }

  /* bg zoom on hover */
  .card-bg {
    transition: transform 0.70s cubic-bezier(0.25,0.46,0.45,0.94);
  }
  .ks-card:hover .card-bg { transform: scale(1.07); }

  /* gradient deepen on hover */
  .card-grad {
    transition: background 0.45s ease;
  }
  .ks-card:hover .card-grad {
    background: linear-gradient(to top,rgba(10,42,74,0.96) 0%,rgba(10,42,74,0.68) 55%,rgba(10,42,74,0.15) 100%);
  }

  /* icon ring */
  .card-icon {
    transition: background 0.3s ease, border-color 0.3s ease;
  }
  .ks-card:hover .card-icon {
    background: rgba(44,124,176,0.22);
    border-color: rgba(44,124,176,0.75);
  }

  /* CTA btn fill wipe */
  .cta-btn::before {
    content:''; position:absolute; inset:0;
    background:#2C7CB0;
    transform:translateX(-101%);
    transition:transform 0.38s cubic-bezier(0.16,1,0.3,1);
  }
  .cta-btn:hover::before { transform:translateX(0); }

  /* ── RESPONSIVE GRID LAYOUT ── */

  /* Mobile default: single column stack */
  .ks-outer-grid {
    grid-template-columns: 1fr !important;
  }
  .ks-right-grid {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto;
  }
  .ks-hero-wrap {
    min-height: 320px;
  }
  .ks-small-card-wrap {
    min-height: 220px;
  }

  /* Tablet (560px+): right grid stays 2-col */
  @media (min-width: 560px) {
    .ks-right-grid {
      grid-template-columns: 1fr 1fr;
    }
    .ks-small-card-wrap {
      min-height: 240px;
    }
  }

  /* Below 560px: right grid collapses to 1 col */
  @media (max-width: 559px) {
    .ks-right-grid {
      grid-template-columns: 1fr !important;
    }
  }

  /* Desktop (900px+): restore original layout exactly */
  @media (min-width: 900px) {
    .ks-outer-grid {
      grid-template-columns: 1fr 2fr !important;
    }
    .ks-hero-wrap {
      min-height: 560px;
    }
    .ks-small-card-wrap {
      min-height: 255px;
    }
    .ks-right-grid {
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr 1fr;
    }
  }

  /* Header responsive */
  .ks-header {
    padding: 48px 32px 40px;
    flex-direction: column;
    align-items: flex-start;
  }
  @media (min-width: 900px) {
    .ks-header {
      padding: 80px 80px 56px;
      flex-direction: row;
      align-items: flex-end;
    }
  }

  /* Footer CTA responsive */
  .ks-footer {
    padding: 32px;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }
  @media (min-width: 900px) {
    .ks-footer {
      padding: 40px 80px;
      flex-direction: row;
      align-items: center;
      gap: 0;
    }
  }

  @media (prefers-reduced-motion:reduce) {
    *,*::before,*::after { animation-duration:0.01ms !important; transition-duration:0.01ms !important; }
  }
`;

/* ── scroll reveal ── */
function useReveal(threshold = 0.06) {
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
const HERO = {
  num: "01",
  title: "Ornamental Fish Breeding",
  desc: "Hand-selected tropical specimens Angelfish, Discus, Guppies, and Fighter Fish bred in controlled ecosystems for vivid colour and robust health.",
  img: "https://plus.unsplash.com/premium_photo-1723672584731-52b5f1a67543?q=80&w=798&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  Icon: Fish,
};

const CARDS = [
  {
    num: "02",
    title: "Aquarium Fish Supply",
    desc: "Direct firm-to-store partnerships with climate controlled logistics that keep every fish in perfect condition.",
    img: "https://i.pinimg.com/736x/f2/57/33/f257334cd56ae4b19793d3a5113e3064.jpg",
    Icon: Waves,
  },
  {
    num: "03",
    title: "Fish Nutrition & Care",
    desc: "Species-specific nutrition programmes built on 15+ years of in-house research for peak aquarium health.",
    img: "https://img.freepik.com/premium-photo/hand-holding-fish-food-pellets-pond-with-koi-fish_1163370-4551.jpg",
    Icon: Salad,
  },
  {
    num: "04",
    title: "Aquaculture Support",
    desc: "Tank systems, water chemistry, and biosecurity consulting so every partner firm meets our standards.",
    img: "https://img.freepik.com/premium-photo/fish-firm-located-thai-country_38678-2628.jpg",
    Icon: Sprout,
  },
  {
    num: "05",
    title: "Custom Tank Design",
    desc: "Bespoke aquarium installations crafted for collectors, offices, and high-end commercial spaces.",
    img: "https://img.freepik.com/free-photo/glass-bowl-with-dried-flowers-fruits-blue-table_2831-8293.jpg",
    Icon: Fish,
  },
];

/* ── card ── */
function Card({ data, tall = false }) {
  const { num, title, desc, img, Icon } = data;
  return (
    <div
      className={`ks-card relative overflow-hidden flex flex-col justify-end ${
        tall ? "min-h-[320px] h-full" : "h-full"
      }`}
      style={{ minHeight: "inherit" }}
    >
      {/* top accent bar */}
      <div className="card-topbar absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2C7CB0] to-transparent z-10" />

      {/* bg image */}
      <div
        className="card-bg absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${img}')` }}
      />

      {/* gradient overlay */}
      <div
        className="card-grad absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to top,rgba(10,42,74,0.90) 0%,rgba(10,42,74,0.48) 48%,rgba(10,42,74,0.06) 100%)",
        }}
      />

      {/* content */}
      <div
        className={`relative z-[3] flex flex-col gap-[10px] ${tall ? "p-10" : "p-7"}`}
      >
        {/* icon */}
        <div
          className="card-icon flex items-center justify-center rounded-sm mb-1"
          style={{
            width: tall ? 48 : 40,
            height: tall ? 48 : 40,
            border: "1px solid rgba(44,124,176,0.38)",
            background: "rgba(44,124,176,0.10)",
            backdropFilter: "blur(6px)",
          }}
        >
          <Icon size={tall ? 22 : 18} strokeWidth={1.7} color="#ffffff" />
        </div>

        {/* title */}
        <h3
          className="font-serif font-bold text-white leading-snug tracking-[-0.02em] m-0"
          style={{ fontSize: tall ? "clamp(1.25rem,2vw,1.7rem)" : "1.05rem" }}
        >
          {title}
        </h3>

        {/* desc — hidden until hover */}
        <p className="card-desc font-serif text-[13px] font-medium text-white/70 leading-[1.75] m-0">
          {desc}
        </p>

        {/* link */}
        <a
          href="/service"
          className="card-link inline-flex items-center gap-[6px] font-serif text-[9px] font-black tracking-[2.5px] uppercase text-[#2C7CB0] no-underline border-b border-[rgba(44,124,176,0.4)] pb-[2px] w-fit hover:text-white hover:border-white/50 transition-colors duration-200"
        >
          {tall ? "Explore Service" : "Explore"}
          <ArrowUpRight size={tall ? 12 : 11} strokeWidth={2.5} />
        </a>
      </div>
    </div>
  );
}

/* ── main ── */
export default function KeyServices() {
  const [hRef, hOn] = useReveal(0.1);
  const [gRef, gOn] = useReveal(0.05);

  return (
    <>
      <style>{ANIM}</style>

      <section className="font-serif bg-white w-full overflow-hidden relative">
        {/* subtle grid texture */}
        {/* font-['Montserrat'] */}
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(10,42,74,1) 1px,transparent 1px),linear-gradient(90deg,rgba(10,42,74,1) 1px,transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* ── HEADER ── */}
        <div
          ref={hRef}
          className="ks-header relative z-10 flex justify-between gap-8 border-b border-[#E8EEF4]"
        >
          {/* Left */}
          <div className="max-w-[520px]">
            {/* eyebrow */}
            <div
              className={`flex items-center gap-3 mb-6 ${hOn ? "anim-hd" : "opacity-0"}`}
            >
              <span className="text-[12px] font-black tracking-[4px] text-[#0a0a0a] uppercase">
                Our Services
              </span>
            </div>

            {/* heading */}
            <h2 className="text-3xl md:text-5xl font-semibold text-black leading-tight">
              What We <em className="not-italic text-[#1B3D6F]">Offer</em>
            </h2>

            {/* sub */}
            <p className="text-[#4D4D4D] text-md font-normal leading-relaxed mb-5 md:mb-6">
              From responsible breeding to full aquaculture support everything
              your aquarium needs, from our firm to your tank.
            </p>
          </div>
        </div>

        {/* ── MASONRY GRID ── */}
        <div
          ref={gRef}
          className="ks-outer-grid relative z-10 grid gap-[2px] p-[2px]"
        >
          {/* LEFT — hero tall card */}
          <div className={`ks-hero-wrap ${gOn ? "anim-g0" : "opacity-0"}`}>
            <Card data={HERO} tall />
          </div>

          {/* RIGHT — 2×2 grid */}
          <div className="ks-right-grid grid gap-[2px]">
            {CARDS.map((card, i) => (
              <div
                key={card.num}
                className={`ks-small-card-wrap ${gOn ? `anim-g${i + 1}` : "opacity-0"}`}
              >
                <Card data={card} />
              </div>
            ))}
          </div>
        </div>

        {/* ── FOOTER CTA ── */}
        <div className="ks-footer relative z-10 flex justify-between border-t border-[#E8EEF4]">
          <p className="m-0 text-[11px] font-semibold tracking-[1px] uppercase text-[#1B3D6F]">
            Trusted by aquarium enthusiasts across the region
          </p>

          <a
            href="/service"
            className="cta-btn relative overflow-hidden inline-flex items-center gap-3 px-4 py-3 bg-[#1B3D6F] text-white font-serif text-[8px] font-black tracking-[2.5px] uppercase no-underline border-[1.5px] border-[#0A2A4A]"
          >
            <span className="relative z-10">View All Services</span>
            <MoveRight size={15} strokeWidth={2} className="relative z-10" />
          </a>
        </div>
      </section>
    </>
  );
}
