import { Navigation } from "@/components/Navigation";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedMusicSection } from "@/components/sections/FeaturedMusicSection";
import { ProducerProjectsSection } from "@/components/sections/ProducerProjectsSection";
import { KhakieeFunkSection } from "@/components/sections/KhakieeFunkSection";
import { CreditsSection } from "@/components/sections/CreditsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/Footer";
import { MusicPlayer } from "@/components/MusicPlayer";
import { TrackModal } from "@/components/TrackModal";
import { artistProfile } from "@/data/artist";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: artistProfile.name,
    alternateName: artistProfile.alias,
    description: artistProfile.positioning,
    genre: artistProfile.genres,
    url: "https://khakiee.in",
    sameAs: [
      "https://www.instagram.com/_khakiee_/",
      "https://youtube.com/c/KhakieeFunk",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SmoothScroll />
      <CustomCursor />
      <Navigation />
      <main id="main-content">
        <HeroSection />
        <FeaturedMusicSection />
        <ProducerProjectsSection />
        <KhakieeFunkSection />
        <CreditsSection />
        <AboutSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
      <MusicPlayer />
      <TrackModal />
    </>
  );
}
