import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServerStatus from "@/components/ServerStatus";
import AboutSection from "@/components/AboutSection";
import FeaturesSection from "@/components/FeaturesSection";
import CommunitySection from "@/components/CommunitySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServerStatus />
        <AboutSection />
        <FeaturesSection />
        <CommunitySection />
      </main>
      <Footer />
    </>
  );
}
