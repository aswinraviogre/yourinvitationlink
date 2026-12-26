import ClientShowcase from "@/components/landing/ClientShowcase";
import FeaturesAndProcess from "@/components/landing/FeaturesAndProcess";
import Footer from "@/components/landing/Footer";
import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";
import Pricing from "@/components/landing/Pricing";
import TestimonialsFaq from "@/components/landing/TestimonialsFaq";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F1B18]">
      <Navbar />
      <main>
        <Hero />
        <ClientShowcase />
        <FeaturesAndProcess />
        <Pricing />
        <TestimonialsFaq />
      </main>
      <Footer />
    </div>
  );
}
