import Navbar from "@/components/Navbar";
import AboutHero from "@/components/AboutHero";
import About from "@/components/About";

export const metadata = {
  title: "About Us | Royal Park Spa Deira Dubai",
  description: "Learn more about Royal Park Spa in Deira Dubai, our 10+ years wellness heritage, 4 core pillars, and bespoke therapeutic philosophy.",
};

export const dynamic = "force-dynamic";

export default function AboutPage() {
  return (
    <main className="w-full min-h-screen bg-[#0e0907] text-[#f7f2ea] flex flex-col">
      {/* Standalone Top Sticky Navbar */}
      <Navbar standalone={true} />

      {/* Dedicated About Hero Component */}
      <AboutHero />

      {/* About Story and 4 Pillars Component */}
      <About />
    </main>
  );
}
