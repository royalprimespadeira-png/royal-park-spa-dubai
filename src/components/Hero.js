"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Hero({
  phone = "+971501234567",
  whatsapp = "971501234567",
}) {
  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello Royal Park Spa, I want to book an appointment.")}`;
  const slides = [
    {
      image: "/images/hero-bg.webp",
      headingLine1: "Luxury Spa",
      headingLine2: "in Deira Dubai",
      alt: "Royal Park Spa luxury ambiance",
    },
    {
      image: "/images/gallerybg.webp",
      headingLine1: "Best Spa",
      headingLine2: " in Dubai",
      alt: "Royal Park Spa gallery",
    },
    {
      image: "/images/contacbg.webp",
      headingLine1: "Best Massage Spa",
      headingLine2: "in Deira, Dubai",
      alt: "Royal Park Spa location",
    },
  ];
  const [activeSlide, setActiveSlide] = useState(0);
  const activeHeading = slides[activeSlide];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative w-full h-[430px] sm:h-[500px] md:h-[560px] bg-[#0e0907] flex items-center justify-center font-sans select-none overflow-hidden">
      <div className="relative w-full max-w-[1440px] h-full overflow-hidden sm:rounded-[28px] md:rounded-[40px] shadow-2xl flex flex-col justify-center">
        {slides.map((slide, index) => (
          <Image
            key={slide.image}
            src={slide.image}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="(max-width: 768px) 100vw, 1440px"
            className={`absolute inset-0 object-cover object-[center_top] pointer-events-none transition-opacity duration-1000 ${
              activeSlide === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* -------------------- CENTERED HEADLINE, TAGLINE & HIGHLIGHTED CTA BUTTONS -------------------- */}
        <div className="relative z-20 px-4 sm:px-8 md:px-12 lg:px-16 my-auto max-w-full md:max-w-[55%] text-center md:text-left flex flex-col items-center md:items-start mx-auto md:mx-0">
          
          {/* Main Editorial Headline */}
          <h1 className="font-serif text-[36px] xs:text-[42px] sm:text-[52px] md:text-[62px] lg:text-[80px] leading-[1.05] font-normal text-[#fcf9f4] tracking-tight drop-shadow-[0_4px_22px_rgba(0,0,0,0.95)]">
            {activeHeading.headingLine1}
            <br />
            {activeHeading.headingLine2}
          </h1>

          {/* Call and WhatsApp actions */}
          <div className="flex flex-row items-center justify-center md:justify-start gap-3.5 sm:gap-4 mt-6 sm:mt-7 md:mt-9 w-full">
            <a
              href={`tel:${phone}`}
              className="border border-[#dfd3c4]/80 text-[#fcf9f4] bg-[#160f0b]/55 hover:bg-[#160f0b]/75 font-semibold rounded-full px-6 sm:px-8 md:px-9 py-3 sm:py-3.5 md:py-4 text-sm sm:text-base tracking-wide shadow-[0_4px_22px_rgba(0,0,0,0.65)] backdrop-blur-sm transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer active:scale-95"
            >
              Call Concierge
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#243525]/90 border border-[#4ade80]/60 text-[#d6ecd8] font-semibold rounded-full px-6 sm:px-8 md:px-9 py-3 sm:py-3.5 md:py-4 text-sm sm:text-base tracking-wide shadow-[0_4px_22px_rgba(0,0,0,0.65)] backdrop-blur-sm transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer active:scale-95"
            >
              WhatsApp
            </a>
          </div>

        </div>

        <div className="absolute bottom-5 sm:bottom-7 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2" aria-label="Hero image slides">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => setActiveSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeSlide === index
                  ? "w-8 bg-[#dfc5a6]"
                  : "w-2 bg-white/55 hover:bg-white"
              }`}
              aria-label={`Show hero image ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
