"use client";

import { Footer } from "./footer";
import { Hero } from "./hero";
import { Nav } from "./nav";
import { useSmoothAnchors } from "./scroll";
import { Business, Categories, DownloadCta, Faq, Features, HowItWorks, Stats, Testimonials, TrustStrip } from "./sections";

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
      <Footer home />
    </div>
  );
}
