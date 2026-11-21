"use client";

import Image from "next/image";
import { servicesData as defaultServices } from "@/data/services";

function PhoneIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Services({
  title = "Spa Services",
  subtitle = "Experience authentic therapeutic rejuvenation crafted with warm essential oils and certified therapists in Deira Dubai.",
  services = defaultServices,
  className = "",
}) {
  return (
    <section
      id="services"
      className={`relative w-full bg-[#0d0806] text-[#f7f2ea] py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden select-none ${className}`}
    >
      {/* Ambient background glow accents */}
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-[#8d735b]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-80 h-80 bg-[#dfc5a6]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 md:mb-20">
          <span className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] text-[#dfc5a6] font-medium block mb-2 sm:mb-3">
            ROYAL PARK SPA EXPERIENCES
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-normal text-[#fcf9f4] leading-[1.1] tracking-tight">
            {title}
          </h2>
          <div className="w-12 sm:w-14 h-[1.5px] bg-[#d3c0ad]/70 mx-auto my-3 sm:my-5" />
          <p className="text-[#c7b7a6] text-xs sm:text-sm md:text-base font-light leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* 8 Services Responsive Grid (4 cols on lg, 2 cols on sm, 1 col on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
          {services.map((service) => {
            const whatsappUrl = `https://wa.me/${service.whatsapp}?text=${encodeURIComponent(
              service.whatsappMessage || `Hello Royal Park Spa, I want to book ${service.title}.`
            )}`;
            const callUrl = `tel:${service.phone}`;

            return (
              <div
                key={service.id}
                className="group rounded-2xl border border-[#8d735b]/50 hover:border-[#dfc5a6] bg-[#160f0b]/90 hover:bg-[#1a120d] backdrop-blur-xs overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl hover:shadow-2xl"
              >
                {/* Service Card Top Image */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-900">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Duration Tag if provided */}
                  {service.duration && (
                    <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-[#8d735b]/50 text-[#eedbc5] text-[10px] sm:text-[11px] px-2.5 py-1 rounded-full font-light tracking-wide">
                      {service.duration}
                    </span>
                  )}
                </div>

                {/* Service Card Body */}
                <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl md:text-[22px] text-[#fcf9f4] font-normal leading-snug mb-1.5 group-hover:text-[#dfc5a6] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[#c5b5a4] text-xs sm:text-sm font-light leading-relaxed mb-4 sm:mb-6 line-clamp-3">
                      {service.description}
                    </p>
                  </div>

                  {/* Dual Action Buttons: Call & WhatsApp with Touch-Friendly Height */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#8d735b]/25">
                    {/* Call Button */}
                    <a
                      href={callUrl}
                      className="border border-[#8d735b]/70 hover:border-[#dfc5a6] hover:bg-[#dfc5a6]/10 text-[#fcf9f4] rounded-full min-h-[40px] py-2 px-3 text-xs sm:text-[13px] font-medium tracking-wide flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer"
                      title={`Call for ${service.title}`}
                    >
                      <PhoneIcon className="w-3.5 h-3.5 text-[#dfc5a6]" />
                      <span>Call</span>
                    </a>

                    {/* WhatsApp Button */}
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#243525] hover:bg-[#2e4530] border border-[#446d47] text-[#d6ecd8] hover:text-white rounded-full min-h-[40px] py-2 px-3 text-xs sm:text-[13px] font-medium tracking-wide flex items-center justify-center gap-1.5 transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
                      title={`WhatsApp booking for ${service.title}`}
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ade80]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Booking Note */}
        <div className="text-center mt-10 sm:mt-16">
          <p className="text-[#a4917e] text-xs sm:text-sm font-light">
            Need a personalized therapeutic package? Call our concierge at{" "}
            <a
              href="tel:+971501234567"
              className="text-[#dfc5a6] underline underline-offset-4 hover:text-white transition-colors"
            >
              +971 50 123 4567
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
