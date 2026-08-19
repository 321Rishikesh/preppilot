import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Demo from "@/components/Demo";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Responsive Navigation Bar */}
      <Navbar />

      {/* Main Page Layout Wrapper */}
      <main className="flex-grow">
        {/* Hero Section & Mock Interview Card */}
        <Hero />

        {/* Interactive Simulated Demo Section */}
        <Demo />

        {/* Workflow Guide */}
        <HowItWorks />

        {/* Grid of Key Features */}
        <Features />

        {/* final Call-To-Action Banner */}
        <CTA />
      </main>

      {/* Simple Footer Links & Info */}
      <Footer />
    </>
  );
}
