import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import FeaturedExcerpts from "@/components/sections/FeaturedExcerpts";
import Work from "@/components/sections/Work";
import About from "@/components/sections/About";
import Currently from "@/components/sections/Currently";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center overflow-x-hidden">
      <Navigation />
      <Hero />
      <Marquee />
      <FeaturedExcerpts />
      <Work />
      <About />
      <Currently />
      <Contact />
    </main>
  );
}
