"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function AboutHero() {
  const raysRef = useRef(null);

  useEffect(() => {
    const container = raysRef.current;
    if (!container) return;

    for (let i = 0; i < 10; i++) {
      const ray = document.createElement("div");
      ray.className =
        "absolute top-[-10%] w-[1px] bg-gradient-to-b from-cyan-300/20 to-transparent";
      ray.style.left = `${5 + i * 9 + Math.random() * 5}%`;
      ray.style.height = `${40 + Math.random() * 30}%`;
      ray.style.opacity = `${0.2 + Math.random() * 0.3}`;
      ray.style.animation = `sway ${3 + Math.random() * 4}s ease-in-out infinite alternate`;
      container.appendChild(ray);
    }
  }, []);

  return (
    <section className="relative flex flex-col font-serif items-center justify-center h-[52vh] min-h-[320px] max-h-[480px] overflow-hidden text-center bg-[#04111F]">
      {/* 🌊 Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://plus.unsplash.com/premium_photo-1661818068162-6f077d492187?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="underwater"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#04111F]/60 via-[#04111F]/5 to-[#04111F]" />

      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_110%,rgba(10,132,214,0.2),transparent_100%)]" />

      {/* Grain (FIXED) */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Rays */}
      <div ref={raysRef} className="absolute inset-0 pointer-events-none" />

      {/* Rings */}
      {/* <div className="absolute w-[580px] h-[580px] border border-cyan-300/10 rounded-full animate-pulse top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute w-[420px] h-[420px] border border-blue-400/10 rounded-full animate-pulse top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 delay-200" />
      <div className="absolute w-[260px] h-[260px] border border-cyan-300/10 rounded-full animate-pulse top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 delay-500" /> */}

      {/* Content */}
      <div className="relative z-10 px-6 max-w-xl">
        {/* <div className="flex items-center justify-center gap-3 text-cyan-300 text-[11px] tracking-[4px] uppercase mb-4">
          <span className="w-6 h-[1px] bg-cyan-200/60"></span>
          Maya Fish Firm
          <span className="w-6 h-[1px] bg-cyan-200/60"></span>
        </div> */}

        <h1 className="text-white font-serif text-4xl sm:text-4xl md:text-5xl font-bold leading-tight">
          About Us
        </h1>

        <p className="text-white mt-3 text-md sm:text-lg md:text-lg lg:text-xl">
          Dedicated to Responsible Ornamental Fish Breeding
        </p>

        <div className="flex items-center justify-center gap-1 mt-6 text-sm text-white/60">
          <Link href="/" className="text-white hover:text-white/70">
            Home
          </Link>
          {"/"}
          <span>About</span>
        </div>
      </div>

      {/* Fish */}
      {/* <div className="absolute right-[-40px] top-1/2 -translate-y-1/2 opacity-[0.04]">
        <svg width="300" viewBox="0 0 200 100">
          <ellipse cx="90" cy="50" rx="75" ry="38" fill="#4FD1E8" />
          <path d="M165 50 L200 20 L188 50 L200 80Z" fill="#4FD1E8" />
        </svg>
      </div> */}

      {/* 🌊 FULL WIDTH ALIVE WAVE */}
      <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-[80px]"
        >
          {/* Back wave */}
          <path fill="#e6f6ff" opacity="0.5">
            <animate
              attributeName="d"
              dur="8s"
              repeatCount="indefinite"
              values="
                M0,70 C300,40 600,100 900,60 C1200,20 1440,80 1440,80 L1440,120 L0,120 Z;
                M0,80 C300,100 600,40 900,80 C1200,100 1440,40 1440,60 L1440,120 L0,120 Z;
                M0,70 C300,40 600,100 900,60 C1200,20 1440,80 1440,80 L1440,120 L0,120 Z
              "
            />
          </path>

          {/* Front wave */}
          <path fill="#ffffff">
            <animate
              attributeName="d"
              dur="5s"
              repeatCount="indefinite"
              values="
                M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z;
                M0,50 C240,20 480,100 720,50 C960,20 1200,100 1440,50 L1440,120 L0,120 Z;
                M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z
              "
            />
          </path>
        </svg>
      </div>

      {/* Animation */}
      <style jsx>{`
        @keyframes sway {
          0% {
            transform: rotate(-5deg) scaleX(1);
          }
          100% {
            transform: rotate(5deg) scaleX(1.5);
          }
        }
      `}</style>
    </section>
  );
}
