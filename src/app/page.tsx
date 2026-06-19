import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StoryBlock from "@/components/StoryBlock";
import HowItWorks from "@/components/HowItWorks";
import WhatsInside from "@/components/WhatsInside";
import WhyNotTikTok from "@/components/WhyNotTikTok";
import BackedByResearch from "@/components/BackedByResearch";
import SocialProof from "@/components/SocialProof";
import FoundingOffer from "@/components/FoundingOffer";
import FAQ from "@/components/FAQ";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";
import TrackEvent from "@/components/TrackEvent";
import { PixelEvent } from "@/lib/analytics";
import { isRevenueCatEnabled } from "@/lib/env";

/**
 * Marketing homepage — a long-form scroll whose job is to funnel visitors into
 * the reset flow. Structure: hero (with the interactive check-in) → story → how
 * it works → waitlist capture (early, high-visibility) → what's inside →
 * why-not-TikTok → backed by research → social proof → founding offer → FAQ.
 */
export default function HomePage() {
  const paymentsEnabled = isRevenueCatEnabled();
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <StoryBlock />
        <HowItWorks />
        {/* Waitlist sits high (right after the concept is explained) so most
            visitors see it without scrolling to the bottom. */}
        <Waitlist />
        <WhatsInside />
        <WhyNotTikTok />
        <BackedByResearch />
        <SocialProof />
        <FoundingOffer paymentsEnabled={paymentsEnabled} />
        <FAQ />
      </main>
      <Footer />
      {/* Meta Pixel ViewContent for the landing page. */}
      <TrackEvent event={PixelEvent.ViewContent} params={{ content_name: "home" }} />
    </>
  );
}
