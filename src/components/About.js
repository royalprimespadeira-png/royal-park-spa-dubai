"use client";

import Image from "next/image";
import Link from "next/link";

function LotusBadgeIcon({ className = "w-5 h-5 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 40 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 2 C16 10, 16 18, 20 24 C24 18, 24 10, 20 2 Z" />
      <path d="M17 10 C11 12, 6 17, 9 23 C13 24, 17 21, 19 18" />
      <path d="M23 10 C29 12, 34 17, 31 23 C27 24, 23 21, 21 18" />
      <path d="M11 18 C5 21, 3 25, 7 27 C11 27, 14 25, 17 23" />
      <path d="M29 18 C35 21, 37 25, 33 27 C29 27, 26 25, 23 23" />
      <path d="M15 27 C18 28.5, 22 28.5, 25 27" />
    </svg>
  );
}

function LeafIcon({ className = "w-5 h-5 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

function SparkleIcon({ className = "w-5 h-5 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </svg>
  );
}

function ShieldCheckIcon({ className = "w-5 h-5 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function HeartHandIcon({ className = "w-5 h-5 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

export default function About({
  kicker = "ABOUT ROYAL PARK SPA",
  heading = "A Sanctuary for Renewal",
  leadParagraph = "In the heart of Deira, Royal Park Spa offers a calm escape with restorative treatments and attentive care.",
  secondParagraph = "Our experienced therapists personalise every visit with considered techniques and soothing botanicals.",
  mainImage = "/images/about/about1.png",
  detailImage = "/images/about/about2.png",
}) {
  const pillars = [
    {
      icon: HeartHandIcon,
      title: "Master Certified Therapists",
      description: "Swedish, Deep Tissue, Balinese, and Ayurvedic expertise.",
    },
    {
      icon: LeafIcon,
      title: "100% Organic Botanicals",
      description: "Carefully selected oils and botanical extracts.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Private Luxury Suites",
      description: "Private rooms designed for comfort and calm.",
    },
    {
      icon: SparkleIcon,
      title: "Tailored Holistic Rituals",
      description: "Treatments tailored to your wellness needs.",
    },
  ];

  return (
    <section
      id="about"
      className="relative w-full bg-[#0e0907] text-[#f7f2ea] py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden select-none"
    >
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 -left-40 w-80 sm:w-96 h-80 sm:h-96 bg-[#8d735b]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -right-40 w-80 sm:w-96 h-80 sm:h-96 bg-[#dfc5a6]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto">
        
        {/* Main 2-Column Luxury Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* ==================== LEFT COLUMN: VISUAL COMPOSITION ==================== */}
          <div className="lg:col-span-6 relative">
            
            {/* Primary Tall Card with luxury gold border */}
            <div className="relative w-full max-w-[500px] mx-auto aspect-[4/5] rounded-[24px] sm:rounded-[36px] overflow-hidden border border-[#8d735b]/50 shadow-2xl group bg-[#160f0b]">
              <Image
                src={mainImage}
                alt="Royal Park Spa therapist in a luxury spa setting"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-700 ease-out"
              />

            </div>

            {/* Overlapping Secondary Card (Hidden on very small screens, visible on sm+) */}
            <div className="hidden sm:block absolute -bottom-6 -right-2 md:-bottom-8 md:-right-4 lg:-right-6 w-48 sm:w-56 md:w-64 aspect-square rounded-[22px] overflow-hidden border border-[#8d735b]/60 shadow-2xl bg-[#140e0b]/95 backdrop-blur-md group cursor-pointer">
              <Image
                src={detailImage}
                alt="Royal Park Spa therapist portrait"
                fill
                sizes="256px"
                className="object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
              />
            </div>

          </div>

          {/* ==================== RIGHT COLUMN: EDITORIAL NARRATIVE ==================== */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Top Tagline with Lotus Emblem */}
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <LotusBadgeIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#dfc5a6]" />
              <span className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] text-[#dfc5a6] font-medium">
                {kicker}
              </span>
            </div>

            {/* Section Headline */}
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-[52px] font-normal text-[#fcf9f4] leading-[1.12] tracking-tight">
              {heading}
            </h2>

            {/* Accent Golden Line */}
            <div className="w-14 sm:w-16 h-[1.5px] bg-[#d3c0ad]/70 my-4 sm:my-6" />

            {/* Story Paragraphs */}
            <p className="text-[#dbcdbd] text-xs sm:text-base font-light leading-relaxed mb-3 sm:mb-4">
              {leadParagraph}
            </p>
            <p className="text-[#a89582] text-xs sm:text-sm font-light leading-relaxed mb-6 sm:mb-8">
              {secondParagraph}
            </p>

            {/* 4 Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mb-7 sm:mb-9">
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="group border border-[#8d735b]/35 hover:border-[#dfc5a6]/70 bg-[#160f0b]/50 hover:bg-[#160f0b]/80 backdrop-blur-xs rounded-xl sm:rounded-2xl p-3.5 sm:p-4 transition-all duration-300"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#241812] border border-[#8d735b]/50 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                        <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#dfc5a6]" />
                      </div>
                      <h3 className="font-serif text-sm sm:text-base text-[#fcf9f4] font-normal leading-tight">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-[#b6a492] text-[11px] sm:text-xs leading-relaxed font-light pl-9 sm:pl-10">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions Row */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <Link
                href="/services"
                className="w-full sm:w-auto text-center bg-[#f3e5d3] hover:bg-[#faede0] text-[#2c1d14] rounded-full px-7 py-3 text-xs sm:text-sm font-medium tracking-wide shadow-md transition-all cursor-pointer"
              >
                Explore Therapies
              </Link>
              
              <Link
                href="/contact"
                className="w-full sm:w-auto text-center border border-[#dfd3c4]/70 hover:border-white text-[#fcf9f4] hover:bg-white/10 rounded-full px-7 py-3 text-xs sm:text-sm font-light tracking-wide transition-all cursor-pointer"
              >
                Book a Consultation
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
