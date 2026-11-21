"use client";

import Image from "next/image";
import { therapistsData as defaultTherapists } from "@/data/therapists";
import { defaultContact } from "@/data/services";

export default function Therapists({
  title = "Meet Our Signature Therapists",
  subtitle = "Expert hands, thoughtful care, and a personalised spa experience in Deira, Dubai.",
  therapists = defaultTherapists,
  className = "",
}) {
  return (
    <section
      id="therapists"
      className={`relative w-full bg-[#0e0907] text-[#f7f2ea] py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden select-none ${className}`}
    >
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 -right-32 w-80 h-80 bg-[#8d735b]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-32 w-80 h-80 bg-[#dfc5a6]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 md:mb-20">
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-[56px] font-normal text-[#eedbc5] leading-[1.1] tracking-tight">
            {title}
          </h2>
          <p className="text-[#d5c5b4] text-xs sm:text-base md:text-lg font-light tracking-wide mt-2.5 sm:mt-4">
            {subtitle}
          </p>
        </div>

        {/* 4 in One Row Desktop Grid (4 cols on lg, 2 cols on sm, 1 col on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7 max-w-md sm:max-w-none mx-auto">
          {therapists.map((therapist) => (
            <div
              key={therapist.id}
              className="group rounded-2xl border border-[#8d735b]/55 hover:border-[#dfc5a6] bg-[#160f0b]/90 hover:bg-[#1a120d] backdrop-blur-xs overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              {/* Therapist Photo Container */}
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#1f1510]">
                <Image
                  src={therapist.image}
                  alt={therapist.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Subtle dark gradient overlay at base */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#160f0b] via-transparent to-black/15 pointer-events-none" />

                {/* Experience badge */}
                {therapist.experience && (
                  <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-[#8d735b]/50 text-[#eedbc5] text-[10px] sm:text-[11px] px-2.5 py-1 rounded-full font-light tracking-wide">
                    {therapist.experience}
                  </span>
                )}
              </div>

              {/* Therapist Card Bottom Info */}
              <div className="p-4 sm:p-5 text-center border-t border-[#8d735b]/30 bg-[#160f0b]">
                <h3 className="font-serif text-lg sm:text-xl md:text-[22px] text-[#fcf9f4] font-normal leading-snug mb-1 group-hover:text-[#dfc5a6] transition-colors">
                  {therapist.name}
                </h3>
                <p className="text-[#c7b7a6] text-xs sm:text-sm font-light tracking-wide mb-1.5">
                  {therapist.role}
                </p>
                {therapist.specialties && (
                  <p className="text-[#a4917e] text-[11px] font-light italic">
                    {therapist.specialties}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Actions */}
        <div className="mt-10 sm:mt-16 md:mt-20 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href={`tel:${defaultContact.phone}`}
            className="w-full sm:w-auto inline-flex items-center justify-center bg-[#dfc5a6] hover:bg-[#ebd8c5] text-[#2c1d14] rounded-full px-8 sm:px-11 py-3.5 sm:py-4 text-sm sm:text-base font-medium tracking-wide shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Call {defaultContact.phoneDisplay}
          </a>
          <a
            href={`https://wa.me/${defaultContact.whatsapp}?text=${encodeURIComponent("Hello Royal Park Spa, I would like to book a session with a therapist.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-[#243525] hover:bg-[#2e4530] border border-[#446d47] text-[#d6ecd8] hover:text-white rounded-full px-8 sm:px-11 py-3.5 sm:py-4 text-sm sm:text-base font-medium tracking-wide shadow-lg transition-all duration-300"
          >
            WhatsApp Booking
          </a>
        </div>

      </div>
    </section>
  );
}
