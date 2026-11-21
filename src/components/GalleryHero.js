"use client";

import Image from "next/image";

export default function GalleryHero({
  title = "Spa Gallery in Deira Dubai",
  phone = "+971501234567",
  whatsapp = "971501234567",
  bgImage = "/images/gallerybg.webp",
}) {
  const callUrl = `tel:${phone}`;
  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello Royal Park Spa, I viewed your gallery and want to book a private suite.")}`;

  return (
    <section className="relative w-full h-[430px] sm:h-[500px] md:h-[560px] px-4 sm:px-6 md:px-12 flex items-center justify-center text-center border-b border-[#8d735b]/30 bg-[#0e0907] overflow-hidden select-none">
      <Image
        src={bgImage}
        alt=""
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
