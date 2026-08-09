import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/landing/Hero";
import Marquee from "@/components/landing/Marquee";
import HowItWorks from "@/components/landing/HowItWorks";
import TeaserResults from "@/components/landing/TeaserResults";
import BottomCTA from "@/components/landing/BottomCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <HowItWorks />
        <TeaserResults />
        <BottomCTA />
      </main>
      <Footer />
    </>
  );
}
