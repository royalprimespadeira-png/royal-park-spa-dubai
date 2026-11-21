"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export default function OfferPopup({
  image = "/images/services/ser1.webp",
  phone = "+971501234567",
  phoneDisplay = "+971 50 123 4567",
  whatsapp = "971501234567",
}) {
  const [open, setOpen] = useState(false);

  const dismiss = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true),18000); // 18 seconds
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") dismiss();
    };

    window.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [open, dismiss]);

  if (!open) return null;

  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    "Hello Royal Park Spa, I want to claim the 99 AED special offer."
  )}`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090604]/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-popup-title"
      onClick={dismiss}
    >
      <div
        className="relative w-full max-w-[390px] max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[20px] border border-[#dfc5a6]/40 bg-[#160f0b] shadow-[0_30px_100px_rgba(0,0,0,0.85)] sm:max-h-[calc(100dvh-48px)] sm:rounded-[24px]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#090604]/75 text-xl leading-none text-white shadow-lg transition hover:scale-105 hover:bg-black sm:right-4 sm:top-4"
          aria-label="Close special offer"
        >
          &times;
        </button>

        <div className="grid grid-cols-1">
          <div className="relative h-[300px] sm:h-[330px]">
            <Image
              src={image}
              alt="Royal Park Spa luxury spa offer"
              fill
              priority
              sizes="390px"
              className="object-cover object-[center_top]"
            />
          </div>

          <div className="flex flex-col items-center justify-center px-5 py-5 text-center sm:px-7 sm:py-6">
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#dfc5a6] sm:text-xs">
              Exclusive Deira Dubai Offer
            </span>

            <h2
              id="offer-popup-title"
              className="mt-2 font-serif text-3xl font-normal leading-[1.05] text-[#fcf9f4]"
            >
              Your Private Spa
              <br />
              Experience
            </h2>

            <div className="mt-3 flex items-end justify-center gap-2 text-[#dfc5a6]">
              <span className="text-sm font-medium sm:text-base">from</span>
              <span className="font-serif text-6xl leading-none sm:text-7xl">99</span>
              <span className="pb-2 text-lg font-semibold sm:text-xl">AED</span>
            </div>

            <p className="mt-3 max-w-[360px] text-xs leading-relaxed text-[#c7b7a6] sm:text-sm">
              Limited-time luxury spa offer. Relax, restore, and renew at Royal Park Spa.
            </p>

            <div className="mt-5 grid w-full max-w-[390px] grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3">
              <a
                href={`tel:${phone}`}
                className="flex min-h-11 items-center justify-center rounded-full border border-[#dfd3c4]/70 bg-[#1e140e] px-3 text-xs font-semibold text-[#fcf9f4] transition hover:border-[#dfc5a6] hover:bg-[#2a1c15] sm:text-sm"
              >
                Call {phoneDisplay}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-center rounded-full border border-[#4ade80]/60 bg-[#243525] px-3 text-xs font-semibold text-[#d6ecd8] transition hover:bg-[#2e4530] hover:text-white sm:text-sm"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
