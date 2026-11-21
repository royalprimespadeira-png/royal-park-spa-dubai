import Navbar from "@/components/Navbar";
import ContactHero from "@/components/ContactHero";
import Contact from "@/components/Contact";
import { contactData } from "@/data/contact";

export const metadata = {
  title: "Contact & Location | Royal Park Spa Deira Dubai",
  description: "Contact Royal Park Spa in Deira Dubai. Find our address, phone numbers, WhatsApp, opening hours, booking form, and Google Map location.",
};

export const dynamic = "force-dynamic";

export default function ContactPage() {
  return (
    <main className="w-full min-h-screen bg-[#0e0907] text-[#f7f2ea] flex flex-col">
      {/* Top Standalone Sticky Navbar */}
      <Navbar standalone={true} />

      {/* Dedicated Contact Hero Component */}
      <ContactHero />

      {/* Main Contact Section with Form, Details & Google Map */}
      <Contact contact={contactData} />
    </main>
  );
}
