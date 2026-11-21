import Navbar from "@/components/Navbar";
import ServicesHero from "@/components/ServicesHero";
import Services from "@/components/Services";
import { servicesData, defaultContact } from "@/data/services";
import Link from "next/link";

export const metadata = {
  title: "Spa Services | Royal Park Spa Deira Dubai",
  description: "Explore our 8 signature spa therapies in Deira Dubai including Full Body Massage, Aromatherapy, Hot Stone, Balinese, Moroccan Bath & Scrub.",
};

export const dynamic = "force-dynamic";

export default function ServicesPage() {
  return (
    <main className="w-full min-h-screen bg-[#0e0907] text-[#f7f2ea] flex flex-col">
      {/* Standalone Top Sticky Navbar */}
      <Navbar standalone={true} />

      {/* Dedicated Services Hero Component */}
      <ServicesHero />

      {/* 8 Services Grid Component (Data passed via props) */}
      <Services
        title="Our Complete Wellness Menu"
        subtitle="Every therapy includes complimentary herbal refreshments and access to our private relaxation lounge."
        services={servicesData}
      />

      {/* Bottom Visit & Concierge Section */}
      <div className="w-full bg-[#140e0b] border-t border-[#8d735b]/30 py-16 px-4 sm:px-6 md:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.2em] text-[#dfc5a6] block mb-2 font-medium">
            VISIT US IN DEIRA DUBAI
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#fcf9f4] mb-4 font-normal">
            Ready to Experience Pure Tranquility?
          </h3>
          <p className="text-[#a89582] text-xs sm:text-sm mb-8 font-light">
            Walk-ins and advance reservations are both welcomed. Connect with our front desk via Call or WhatsApp for instant confirmation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${defaultContact.phone}`}
              className="bg-[#f3e5d3] hover:bg-[#faede0] text-[#2c1d14] rounded-full px-7 py-3 text-xs sm:text-sm font-medium tracking-wide shadow-lg transition-all cursor-pointer"
            >
              Call {defaultContact.phoneDisplay}
            </a>

            <a
              href={`https://wa.me/${defaultContact.whatsapp}?text=${encodeURIComponent("Hello Royal Park Spa, I want to book an appointment.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#243525] hover:bg-[#2e4530] border border-[#446d47] text-[#d6ecd8] hover:text-white rounded-full px-7 py-3 text-xs sm:text-sm font-medium tracking-wide transition-all shadow-md cursor-pointer"
            >
              Chat on WhatsApp
            </a>

            <Link
              href="/"
              className="border border-[#dfd3c4]/70 hover:border-white text-[#fcf9f4] hover:bg-white/10 rounded-full px-7 py-3 text-xs sm:text-sm font-light tracking-wide transition-all cursor-pointer"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
