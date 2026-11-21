import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Therapists from "@/components/Therapists";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Contact from "@/components/Contact";
import { servicesData } from "@/data/services";
import { therapistsData } from "@/data/therapists";
import { galleryData } from "@/data/gallery";
import { contactData } from "@/data/contact";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#0e0907] flex flex-col">
      {/* Fixed Sticky Top Navbar (Same as all other pages) */}
      <Navbar />

      {/* Main Hero Component */}
      <Hero />

      {/* About immediately follows the hero */}
      <About />
      <Services services={servicesData} />
      <Therapists therapists={therapistsData} />
      <Gallery items={galleryData} showViewAll={false} />
      <Contact contact={contactData} />
    </main>
  );
}
