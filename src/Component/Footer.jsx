"use client";

import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/service" },
  { label: "Contact", href: "/contact" },
];

const INFO_LINKS = [
  { label: "Ornamental Fish", href: "/service" },
  { label: "Aquarium Supply", href: "/service" },
  { label: "Fish Breeding", href: "/service" },
  { label: "Sustainable Firming", href: "/about" },
];

const SOCIALS = [
  { I: FaFacebookF, l: "Facebook", href: "#" },
  { I: FaInstagram, l: "Instagram", href: "#" },
  { I: FaYoutube, l: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="font-serif">
      {/* ── FOOTER BODY ── */}
      <div className="relative pt-14 px-8 overflow-hidden">
        {/* bg image — blurred */}

        <video
          autoPlay
          muted
          loop
          playsInline
          className="hidden md:flex bg-video absolute inset-0 z-0 w-full h-full object-cover blur-[1px]"
        >
          <source src="/FooterBgVideo.mp4" type="video/mp4" />
        </video>

        <video
          autoPlay
          muted
          loop
          playsInline
          className="flex md:hidden bg-video absolute inset-0 z-0 w-full object-cover h-full blur-[1px]"
        >
          <source src="/FooterBgMobileVideo.mp4" type="video/mp4" />
        </video>

        {/* overlay */}
        <div className="absolute inset-0 z-[1] bg-[rgba(6,14,31,0.15)]" />

        {/* inner */}
        <div className="relative z-[2] max-w-[1160px] mx-auto">
          {/* ── GRID ── */}
          {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.2fr] gap-8 lg:gap-x-14 pb-12"> */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.2fr] gap-8 lg:gap-x-14 pb-12 text-center md:text-left justify-items-center md:justify-items-start">
            {/* COL 1 — Brand */}
            <div>
              <a
                href="/"
                className="flex items-center justify-center md:justify-start -translate-x-2 md:-translate-x-0 gap-[9px] mb-[1.1rem] no-underline"
              >
                <Image
                  src="/logo1.png"
                  alt="Maya Fish Firm"
                  width={36}
                  height={36}
                  style={{
                    objectFit: "contain",
                    filter: "brightness(0) invert(1)",
                    opacity: 0.9,
                  }}
                />
                <div className="flex flex-col leading-[1.25]">
                  <span className="text-[17px] font-bold text-white tracking-[0.5px]">
                    MAYA <span className="text-[#4FD1E8]">FISH FIRM</span>
                  </span>
                  <span className="text-[9px] font-medium tracking-[2px] uppercase text-[rgba(79,209,232,0.6)] mt-[1px]">
                    Ornamental · Aquarium
                  </span>
                </div>
              </a>

              <p className="text-[12px] font-normal text-white/90 leading-[1.85] mb-[1.4rem] max-w-[280px]">
                MAYA Fish Firm is dedicated to producing high-quality ornamental
                fish through responsible breeding, proper water management and
                balanced nutrition.
              </p>

              <div className="flex justify-center md:items-center md:justify-start gap-[7px]">
                {SOCIALS.map(({ I, l, href }) => (
                  <a
                    key={l}
                    href={href}
                    aria-label={l}
                    className="w-[30px] h-[30px] rounded-full border border-white/90 bg-transparent flex items-center justify-center text-white/90 text-[11px] no-underline cursor-pointer transition-all duration-200 hover:border-[rgba(79,209,232,0.45)] hover:text-[#4FD1E8] hover:bg-[rgba(79,209,232,0.05)] hover:-translate-y-[2px]"
                  >
                    <I />
                  </a>
                ))}
              </div>
            </div>

            {/* COL 2 — Quick Links */}
            <div>
              <p className="text-[11px] font-bold text-white m-0 mb-[1.3rem] tracking-[1.5px] uppercase">
                Quick links
              </p>
              <ul className="list-none p-0 m-0 flex flex-col gap-[0.9rem]">
                {NAV_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-[12.5px] font-normal text-white/90 no-underline block transition-colors duration-[180ms] hover:text-[rgba(255,255,255,0.88)]"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* COL 3 — Information */}
            <div>
              <p className="text-[11px] font-bold text-white m-0 mb-[1.3rem] tracking-[1.5px] uppercase">
                Information
              </p>
              <ul className="list-none p-0 m-0 flex flex-col gap-[0.9rem]">
                {INFO_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-[12.5px] font-normal text-white/90 no-underline block transition-colors duration-[180ms] hover:text-[rgba(255,255,255,0.88)]"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* COL 4 — Get in touch */}
            <div>
              <p className="text-[11px] font-bold text-white m-0 mb-[1.3rem] tracking-[1.5px] uppercase">
                Get in touch
              </p>
              <div className="flex flex-col gap-[1.05rem]">
                {/* Phone */}
                <div className="flex items-center md:justify-start justify-center gap-[9px]">
                  <span className="w-[26px] h-[26px] rounded-[6px] bg-[rgba(79,209,232,0.10)] flex items-center justify-center flex-shrink-0 text-white text-[15px]">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.18 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[12.5px] font-normal text-white/90">
                    <a
                      href="tel:+918056142174"
                      className="text-white/90 no-underline transition-colors duration-[180ms] hover:text-white"
                    >
                      +91 8056142174
                    </a>
                  </span>
                </div>

                {/* Email */}
                <div className="flex items-center md:justify-start justify-center gap-[9px]">
                  <span className="w-[26px] h-[26px] rounded-[6px] bg-[rgba(79,209,232,0.10)] flex items-center justify-center flex-shrink-0 text-white text-[15px]">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                      <rect
                        x="2"
                        y="4"
                        width="20"
                        height="16"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <polyline
                        points="22,6 12,13 2,6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[12.5px] font-normal text-[rgba(255,255,255,0.42)]">
                    <a
                      href="mailto:mayafishfirm3245@gmail.com"
                      className="text-white/90 no-underline transition-colors duration-[180ms] hover:text-white"
                    >
                      mayafishfirm3245@gmail.com
                    </a>
                  </span>
                </div>

                {/* Address */}
                <div className="flex items-start justify-center gap-[0%] md:gap-[9px]">
                  <span className="w-[26px] h-[26px] rounded-[6px] bg-[rgba(79,209,232,0.10)] flex items-center justify-center flex-shrink-0 text-white text-[15px]">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="12"
                        cy="10"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                    </svg>
                  </span>
                  <span className="text-[12.5px] font-normal text-white/90">
                    NO 20, RAJAJI STREET, LAKSHMIPURAM, CHENNAI , <br /> Pin
                    600099
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── BOTTOM BAR ── */}
          <div className="border-t-1 border-white/[0.4] pt-[1.1rem] pb-[1.4rem] flex items-center justify-center flex-wrap gap-2">
            <span className="text-[11.5px] font-normal text-white/90">
              Copyright © 2026{" "}
              <a href="/" className="text-[#4FD1E8] no-underline ">
                {/* <a
                href="/"
                className="flex items-center justify-center md:justify-start gap-[9px] mb-[1.1rem] no-underline"
              > */}
                MAYA FISH FIRM
              </a>
              . All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
