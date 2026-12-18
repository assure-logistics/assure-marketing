import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PlatformFeatures from "@/components/PlatformFeatures";
import Services from "@/components/Services";
import Tracking from "@/components/Tracking";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <PlatformFeatures />
        <Services />
        <Tracking />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
