import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { ClubsCarousel } from "@/components/sections/ClubsCarousel";
import { WhyJoin } from "@/components/sections/WhyJoin";
import { ContactStrip } from "@/components/sections/ContactStrip";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <StatsBar />
        <ClubsCarousel />
        <WhyJoin />
        <ContactStrip />
      </main>
      <Footer />
    </>
  );
}
