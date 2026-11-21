import Navbar from "@/components/Navbar";
import TherapistsHero from "@/components/TherapistsHero";
import Therapists from "@/components/Therapists";
import { therapistsData } from "@/data/therapists";
import { defaultContact } from "@/data/services";
import Link from "next/link";

export const metadata = {
  title: "Our Therapists | Royal Park Spa Deira Dubai",
  description: "Meet the certified team of international therapists and wellness experts at Royal Park Spa in Deira Dubai.",
};

export const dynamic = "force-dynamic";

export default function TherapistsPage() {
  return (
    <main className="w-full min-h-screen bg-[#0e0907] text-[#f7f2ea] flex flex-col">
      {/* Standalone Top Sticky Navbar */}
      <Navbar standalone={true} />

      {/* Dedicated Therapists Hero Component */}
      <TherapistsHero />

      {/* 4 in One Row Therapists Component */}
      <Therapists
        therapists={therapistsData}
        title="Meet Our Signature Therapists"
        subtitle="Expert hands, thoughtful care, and a personalised spa experience in Deira, Dubai."
      />

      {/* Bottom Visit & Concierge Section */}
      <div className="w-full bg-[#140e0b] border-t border-[#8d735b]/30 py-16 px-4 sm:px-6 md:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.2em] text-[#dfc5a6] block mb-2 font-medium">
            RESERVE WITH YOUR PREFERRED THERAPIST
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#fcf9f4] mb-4 font-normal">
            Ready to Unwind Today?
          </h3>
          <p className="text-[#a89582] text-xs sm:text-sm mb-8 font-light">
            You can request a specific therapist when booking. Connect directly with our concierge via Call or WhatsApp for real-time availability.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${defaultContact.phone}`}
              className="bg-[#f3e5d3] hover:bg-[#faede0] text-[#2c1d14] rounded-full px-7 py-3 text-xs sm:text-sm font-medium tracking-wide shadow-lg transition-all cursor-pointer"
            >
              Call {defaultContact.phoneDisplay}
            </a>

            <a
              href={`https://wa.me/${defaultContact.whatsapp}?text=${encodeURIComponent("Hello Royal Park Spa, I would like to book a session with a therapist.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#243525] hover:bg-[#2e4530] border border-[#446d47] text-[#d6ecd8] hover:text-white rounded-full px-7 py-3 text-xs sm:text-sm font-medium tracking-wide transition-all shadow-md cursor-pointer"
            >
              Chat on WhatsApp
            </a>

            <Link
              href="/services"
              className="border border-[#dfd3c4]/70 hover:border-white text-[#fcf9f4] hover:bg-white/10 rounded-full px-7 py-3 text-xs sm:text-sm font-light tracking-wide transition-all cursor-pointer"
            >
              View Services Menu
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
