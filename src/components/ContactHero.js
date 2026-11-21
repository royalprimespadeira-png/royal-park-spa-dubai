"use client";

import Image from "next/image";
import Link from "next/link";
import { contactData } from "@/data/contact";

function LotusIcon({ className = "w-5 h-5 text-[#dfc5a6]" }) {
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

function PhoneIcon({ className = "w-3.5 h-3.5 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-3.5 h-3.5 text-[#4ade80]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function ContactHero({
  kicker = "RESERVATIONS & CONCIERGE • DEIRA DUBAI",
  title = "Royal Park Spa in Deira Dubai",
  subtitle = "Visit our private spa or reserve your therapy session by phone or WhatsApp.",
  phone = contactData?.phones?.[0]?.number || "+971501234567",
  whatsapp = contactData?.whatsapp?.number || "971501234567",
  heroImage = "/images/contacbg.webp",
}) {
  const callUrl = `tel:${phone}`;
  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello Royal Park Spa, I want to book an appointment.")}`;

  return (
    <section className="relative w-full min-h-[430px] sm:min-h-[500px] md:min-h-[560px] py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 flex items-center justify-center text-center border-b border-[#8d735b]/30 overflow-hidden select-none">
      <Image
        src={heroImage}
        alt="Royal Park Spa contact and location"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_top] pointer-events-none"
      />
      <div className="relative z-10 flex flex-col items-center px-2">
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#fcf9f4] tracking-tight leading-[1.05] drop-shadow-[0_3px_16px_rgba(0,0,0,0.95)]">
          {title}
        </h1>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6 sm:mt-8">
          <a
            href={callUrl}
            className="border border-[#dfd3c4]/80 text-[#fcf9f4] bg-[#160f0b]/55 hover:bg-[#160f0b]/75 rounded-full px-6 sm:px-8 py-3 text-sm sm:text-base font-medium tracking-wide shadow-lg backdrop-blur-sm transition-all"
          >
            Call Concierge
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#243525]/90 hover:bg-[#28462c] border border-[#4ade80]/60 text-[#d6ecd8] rounded-full px-6 sm:px-8 py-3 text-sm sm:text-base font-medium tracking-wide shadow-lg backdrop-blur-sm transition-all"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
