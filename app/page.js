import Nav from "@/components/ledgerflow/Nav";
import Hero from "@/components/ledgerflow/Hero";
import LogoBar from "@/components/ledgerflow/LogoBar";
import Stats from "@/components/ledgerflow/Stats";
import Features from "@/components/ledgerflow/Features";
import HowItWorks from "@/components/ledgerflow/HowItWorks";
import Testimonials from "@/components/ledgerflow/Testimonials";
import Pricing from "@/components/ledgerflow/Pricing";
import FAQ from "@/components/ledgerflow/FAQ";
import CTA from "@/components/ledgerflow/CTA";
import Footer from "@/components/ledgerflow/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-primary"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <LogoBar />
        <Stats />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
