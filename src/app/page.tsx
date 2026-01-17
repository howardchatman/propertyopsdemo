export const revalidate = 0;

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AIVAChat from "@/components/AIVAChat";
import LeadCaptureWrapper from "@/components/LeadCaptureWrapper";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <LeadCaptureWrapper delay={5000} source="landing_page" />
      <Hero />
      <Features />
      <Testimonials />
      <ContactSection />
      <Footer />
      <AIVAChat />
    </main>
  );
}
