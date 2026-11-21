import Navbar from "@/components/Navbar";
import GalleryHero from "@/components/GalleryHero";
import Gallery from "@/components/Gallery";
import { galleryData } from "@/data/gallery";
import { defaultContact } from "@/data/services";
import Link from "next/link";

export const metadata = {
  title: "Sanctuary Gallery | Royal Park Spa Deira Dubai",
  description: "View our photo gallery of private VIP suites, ambient massage rooms, organic aromatherapy oils, and relaxation lounges at Royal Park Spa in Deira Dubai.",
};

export const dynamic = "force-dynamic";

export default function GalleryPage() {
  return (
    <main className="w-full min-h-screen bg-[#0e0907] text-[#f7f2ea] flex flex-col">
      {/* Fixed Sticky Top Navbar */}
      <Navbar />

      {/* Dedicated Gallery Hero Component */}
      <GalleryHero />

      {/* Interactive Gallery Component with Filters & Modal Lightbox */}
      <Gallery items={galleryData} />

      {/* Bottom Visit & Concierge Section */}
      <div className="w-full bg-[#140e0b] border-t border-[#8d735b]/30 py-16 px-4 sm:px-6 md:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.2em] text-[#dfc5a6] block mb-2 font-medium">
            RESERVE A PRIVATE VIP SUITE
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#fcf9f4] mb-4 font-normal">
            Immerse Yourself in Pure Tranquility
          </h3>
          <p className="text-[#a89582] text-xs sm:text-sm mb-8 font-light leading-relaxed">
            All private suites are equipped with acoustic insulation, ambient dimming, and ensuite steam shower facilities. Connect with our concierge to book your session today.
          </p>

          <div className="flex flex-col items-center justify-center gap-3">
            <div className="grid grid-cols-2 gap-3 w-full max-w-[440px]">
            <a
              href={`tel:${defaultContact.phone}`}
              className="bg-[#f3e5d3] hover:bg-[#faede0] text-[#2c1d14] rounded-full px-4 sm:px-7 py-3 text-xs sm:text-sm font-medium tracking-wide shadow-lg transition-all cursor-pointer text-center whitespace-nowrap"
            >
              Call {defaultContact.phoneDisplay}
            </a>

            <a
              href={`https://wa.me/${defaultContact.whatsapp}?text=${encodeURIComponent("Hello Royal Park Spa, I want to book an appointment.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#243525] hover:bg-[#2e4530] border border-[#446d47] text-[#d6ecd8] hover:text-white rounded-full px-4 sm:px-7 py-3 text-xs sm:text-sm font-medium tracking-wide transition-all shadow-md cursor-pointer text-center whitespace-nowrap"
            >
              Chat on WhatsApp
            </a>
            </div>

            <Link
              href="/services"
              className="border border-[#dfd3c4]/70 hover:border-white text-[#fcf9f4] hover:bg-white/10 rounded-full px-7 py-3 text-xs sm:text-sm font-light tracking-wide transition-all cursor-pointer text-center"
            >
              View Services Menu
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
