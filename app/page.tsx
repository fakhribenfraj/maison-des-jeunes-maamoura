import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { FeaturedClubs } from "@/components/sections/FeaturedClubs";
import { WhyJoin } from "@/components/sections/WhyJoin";
import { Testimonials } from "@/components/sections/Testimonials";
import { Gallery } from "@/components/sections/Gallery";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { UpcomingEvents } from "@/components/sections/UpcomingEvents";
import { ClubsCarousel } from "@/components/sections/ClubsCarousel";
import { RegistrationCTA } from "@/components/sections/RegistrationCTA";
import { FAQ } from "@/components/sections/FAQ";
import { ContactStrip } from "@/components/sections/ContactStrip";
import { AnnouncementBanner } from "@/components/sections/AnnouncementBanner";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Top banner for urgent announcements */}
        <AnnouncementBanner />
        
        {/* Hero section */}
        <Hero />
        
        {/* Key stats bar */}
        <StatsBar />
        
        {/* Featured clubs - highlighted top 3 */}
        <FeaturedClubs />
        
        {/* Why join section */}
        <WhyJoin />
        
        {/* Social proof - testimonials */}
        <Testimonials />
        
        {/* Activity gallery */}
        <Gallery />
        
        {/* Opening hours */}
        <OpeningHours />
        
        {/* Upcoming events */}
        <UpcomingEvents />
        
        {/* Clubs carousel */}
        <ClubsCarousel />
        
        {/* Registration CTA - conversion moment */}
        <RegistrationCTA />
        
        {/* FAQ - reduces friction */}
        <FAQ />
        
        {/* Contact strip */}
        <ContactStrip />
      </main>
      <Footer />
    </>
  );
}