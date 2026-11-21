"use client";

import Image from "next/image";
import Link from "next/link";
import { contactData } from "@/data/contact";
import { servicesData } from "@/data/services";

function PhoneIcon({ className = "w-4 h-4 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-4 h-4 text-[#4ade80]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function MapPinIcon({ className = "w-4 h-4 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function MailIcon({ className = "w-4 h-4 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function ClockIcon({ className = "w-4 h-4 text-[#dfc5a6]" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#080504] text-[#f7f2ea] border-t border-[#8d735b]/35 pt-12 sm:pt-20 pb-8 px-4 sm:px-6 md:px-10 lg:px-16 select-none relative overflow-hidden">
      
      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/4 w-80 sm:w-96 h-40 bg-[#8d735b]/10 blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-80 sm:w-96 h-40 bg-[#dfc5a6]/10 blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto">
        
        {/* ==================== 1. TOP PRE-FOOTER VIP CALLOUT ==================== */}
        <div className="bg-[#140d09]/90 border border-[#8d735b]/45 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 mb-12 sm:mb-16 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 shadow-2xl backdrop-blur-md">
          <div className="text-center md:text-left">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#dfc5a6] font-medium block mb-1">
              EXCLUSIVE SANCTUARY IN DEIRA DUBAI
            </span>
            <h3 className="font-serif text-xl sm:text-3xl lg:text-4xl text-[#fcf9f4] font-normal leading-snug">
              Unwind With Bespoke Wellness Today
            </h3>
            <p className="text-[#a4917e] text-xs sm:text-sm font-light mt-1 max-w-xl">
              Walk-ins and private suite reservations welcome 7 days a week from 10:00 AM to 02:00 AM.
            </p>
          </div>

          <div className="w-full md:w-auto flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 flex-shrink-0">
            <a
              href={`tel:${contactData.phones[0].number}`}
              className="w-full sm:w-auto text-center bg-[#dfc5a6] hover:bg-[#ebd8c5] text-[#2c1d14] rounded-full px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium tracking-wide shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#2c1d14]" />
              <span>Call Concierge</span>
            </a>

            <a
              href={`https://wa.me/${contactData.whatsapp.number}?text=${encodeURIComponent("Hello Royal Park Spa, I want to book an appointment.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center bg-[#243525] hover:bg-[#2e4530] border border-[#446d47] text-[#d6ecd8] hover:text-white rounded-full px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium tracking-wide transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#4ade80]" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>

        {/* ==================== 2. MAIN 4-COLUMN FOOTER GRID ==================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 sm:pb-14 border-b border-[#8d735b]/25">
          
          {/* Column 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-3.5 group">
              <Image
                src="/images/logo.png"
                alt="Royal Park Spa"
                width={200}
                height={60}
                className="h-9 sm:h-11 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>

            <p className="text-[#c7b7a6] text-xs sm:text-sm font-light leading-relaxed mb-5 max-w-sm">
              An oasis of authentic holistic therapies, certified international therapists, and luxurious private suites nestled in the heart of Deira Dubai.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] sm:text-[11px] tracking-wider uppercase text-[#dfc5a6] font-medium">
                Accreditations:
              </span>
              <span className="text-[10px] sm:text-[11px] bg-[#1a120d] border border-[#8d735b]/40 text-[#eedbc5] px-2.5 py-0.5 rounded-full font-light">
                Certified Therapists
              </span>
              <span className="text-[10px] sm:text-[11px] bg-[#1a120d] border border-[#8d735b]/40 text-[#eedbc5] px-2.5 py-0.5 rounded-full font-light">
                Organic Oils
              </span>
            </div>
          </div>

          {/* Column 2: Signature Services (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#dfc5a6] font-medium mb-3 sm:mb-5">
              SIGNATURE THERAPIES
            </h4>
            <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm font-light text-[#c7b7a6]">
              {servicesData.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="hover:text-[#dfc5a6] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="text-[#8d735b] text-[10px] group-hover:translate-x-0.5 transition-transform">›</span>
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#dfc5a6] font-medium mb-3 sm:mb-5">
              EXPLORE
            </h4>
            <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm font-light text-[#c7b7a6]">
              <li>
                <Link href="/" className="hover:text-[#dfc5a6] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#dfc5a6] transition-colors">
                  Spa Services
                </Link>
              </li>
              <li>
                <Link href="/therapists" className="hover:text-[#dfc5a6] transition-colors">
                  Our Therapists
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#dfc5a6] transition-colors">
                  Sanctuary Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#dfc5a6] transition-colors">
                  About Sanctuary
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#dfc5a6] transition-colors">
                  Contact & Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#dfc5a6] font-medium mb-3 sm:mb-5">
              SANCTUARY DETAILS
            </h4>
            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm font-light text-[#c7b7a6]">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="w-4 h-4 text-[#dfc5a6] flex-shrink-0 mt-0.5" />
                <span>
                  {contactData.address.line1}, {contactData.address.line2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="w-4 h-4 text-[#dfc5a6] flex-shrink-0" />
                <a
                  href={`tel:${contactData.phones[0].number}`}
                  className="hover:text-[#dfc5a6] text-[#fcf9f4] font-medium transition-colors"
                >
                  {contactData.phones[0].display}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon className="w-4 h-4 text-[#dfc5a6] flex-shrink-0" />
                <a
                  href={`mailto:${contactData.email}`}
                  className="hover:text-[#dfc5a6] transition-colors"
                >
                  {contactData.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="w-4 h-4 text-[#dfc5a6] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#fcf9f4] font-medium">Monday – Sunday</p>
                  <p className="text-[#a4917e] text-xs">10:00 AM – 02:00 AM</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* ==================== 3. BOTTOM COPYRIGHT & BACK TO TOP ==================== */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs font-light text-[#8e7e70] text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Royal Park Spa Deira Dubai. All Rights Reserved.
          </p>

          <p className="italic font-serif text-[#b89f80] text-sm hidden sm:block">
            “Relax your body. Refresh your mind.”
          </p>

          <button
            onClick={scrollToTop}
            className="text-[#dfc5a6] hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
            title="Scroll to top"
          >
            <span>Back to top</span>
            <span className="text-xs">↑</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
