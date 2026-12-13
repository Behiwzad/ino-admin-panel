"use client";

import { Hero, Nav } from "./hero";
import { useSmoothAnchors } from "./scroll";
import { Business, Categories, DownloadCta, Faq, Features, Footer, HowItWorks, Stats, Testimonials, TrustStrip } from "./sections";

export function Landing() {
  useSmoothAnchors();
  return (
    <div className="min-h-dvh overflow-x-clip bg-surface text-ink">
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <Stats />
        <Features />
        <Categories />
        <HowItWorks />
        <Business />
        <Testimonials />
        <Faq />
        <DownloadCta />
      </main>
      <Footer />
    </div>
  );
}
