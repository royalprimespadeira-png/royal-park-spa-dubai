"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

function PhoneIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function MenuIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function CloseIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export default function Navbar({
  logoSrc = "/images/logo.png",
  brandName = "Royal Park Spa",
  navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Therapists", href: "/therapists" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  phone = "+971501234567",
  whatsapp = "971501234567",
  className = "",
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello Royal Park Spa, I want to book an appointment.")}`;
  const callUrl = `tel:${phone}`;

  return (
    <header className={`sticky top-0 z-50 w-full bg-[#120c08]/95 backdrop-blur-md border-b border-[#8d735b]/35 py-3 px-4 sm:px-8 md:px-12 transition-all ${className}`}>
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        
        {/* Brand Logo with Highlighted Luminous Gold Glow & Framing Pill */}
        <Link href="/" className="relative flex items-center group cursor-pointer transition-transform duration-300 hover:scale-105" title={brandName}>
          <div className="absolute -inset-3 bg-gradient-to-r from-[#dfc5a6]/55 via-[#d4af37]/35 to-transparent rounded-full blur-xl opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none" />
          
          <div className="relative flex items-center px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-2xl bg-black/45 border border-[#dfc5a6]/45 backdrop-blur-sm shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
            <Image
              src={logoSrc}
              alt={brandName}
              width={280}
              height={85}
              priority
              className="h-9 sm:h-11 md:h-13 w-auto object-contain brightness-125 contrast-115 drop-shadow-[0_2px_14px_rgba(223,197,166,0.65)] drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]"
            />
          </div>
        </Link>

        {/* Desktop Center Pill Menu (Exact match to reference) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex bg-[#f5e8d8]/95 backdrop-blur-md text-[#2c1d14] rounded-full p-1.5 items-center shadow-[0_8px_24px_rgba(0,0,0,0.4)] border border-[#e5d2bc]/80"
        >
          {navItems.map((item) => {
            const isActive =
              (item.href === "/" && pathname === "/") ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-full text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#2b1e16] text-[#f7f2eb] px-4 sm:px-5 py-1.5 shadow-md"
                    : "text-[#3d2a1f] hover:text-[#0f0a07] hover:bg-[#e7d4be]/60 px-3 sm:px-4 py-1.5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Action Buttons (Call Concierge & WhatsApp) */}
        <div className="hidden lg:flex items-center gap-2.5 sm:gap-3">
          <a
            href={callUrl}
            className="border border-[#dfd3c4]/80 hover:border-white text-[#fcf9f4] hover:bg-white/10 rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium tracking-wide flex items-center gap-1.5 transition-all duration-200 shadow-sm"
            title="Call Royal Park Spa"
          >
            <PhoneIcon className="w-3.5 h-3.5 text-[#dfc5a6]" />
            <span>Call Concierge</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-[#1c3821] to-[#254d2a] hover:from-[#234729] hover:to-[#2e5d34] border border-[#4ade80]/60 text-[#e2f7e4] hover:text-white rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium tracking-wide flex items-center gap-1.5 transition-all duration-200 shadow-sm"
            title="WhatsApp Royal Park Spa"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ade80]" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Right Controls: Unified Luxury Glass Action Capsule */}
        <div className="flex lg:hidden items-center gap-2 bg-[#160f0b]/85 backdrop-blur-lg border border-[#8d735b]/50 rounded-full p-1.5 shadow-xl">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#203623] hover:bg-[#28462c] border border-[#4ade80]/50 text-[#dcf4df] px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-medium shadow-sm transition-all"
            aria-label="WhatsApp Us"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ade80]" />
            <span className="hidden xs:inline">WhatsApp</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-9 h-9 rounded-full bg-[#241812] hover:bg-[#2e1f17] border border-[#dfc5a6]/50 flex items-center justify-center text-[#dfc5a6] transition-all shadow-inner"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <CloseIcon className="w-4 h-4 text-white" /> : <MenuIcon className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-[#8d735b]/30 bg-[#160f0b]/98 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-xl">
          <nav className="flex flex-col gap-1.5 mb-4">
            {navItems.map((item) => {
              const isActive =
                (item.href === "/" && pathname === "/") ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#dfc5a6] text-[#2c1d14]"
                      : "text-[#eedbc5] hover:bg-[#241812]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#8d735b]/25">
            <a
              href={callUrl}
              className="border border-[#8d735b]/70 text-[#fcf9f4] py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#dfc5a6]" />
              <span>Call Now</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#243525] border border-[#446d47] text-[#d6ecd8] py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ade80]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
