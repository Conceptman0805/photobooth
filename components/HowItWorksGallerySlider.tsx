"use client";

import { useEffect, useState } from "react";
import HowItWorks from "@/components/HowItWorks";
import Gallery from "@/components/Gallery";

export default function HowItWorksGallerySlider() {
  const [activePage, setActivePage] = useState<"how-it-works" | "gallery">(
    "how-it-works"
  );
  const [howItWorksResetKey, setHowItWorksResetKey] = useState(0);
  useEffect(() => {
    const showGallery = () => {
      setHowItWorksResetKey((key) => key + 1);
      setActivePage("gallery");
    };

    const showHowItWorks = () => {
      setActivePage("how-it-works");
    };

    window.addEventListener("show-gallery", showGallery);
    window.addEventListener("show-how-it-works", showHowItWorks);

    return () => {
      window.removeEventListener("show-gallery", showGallery);
      window.removeEventListener("show-how-it-works", showHowItWorks);
    };
  }, []);
  return (
    <section
      id="how-it-works-gallery-slider"
      className="relative overflow-hidden bg-black"
    >
      <div
        className={`flex w-[200%] transition-transform duration-700 ease-in-out ${
          activePage === "gallery" ? "-translate-x-1/2" : "translate-x-0"
        }`}
      >
        <div className="relative w-1/2 shrink-0">
          <HowItWorks key={howItWorksResetKey} />

          <button
            type="button"
            onClick={() => {
              setHowItWorksResetKey((key) => key + 1);
              setActivePage("gallery");
            }}
            aria-label="Open Gallery"
            className="absolute right-6 top-1/2 z-20 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/50 text-2xl text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
          >
            →
          </button>
        </div>

        <div className="relative w-1/2 shrink-0">
          <Gallery />

          <button
            type="button"
            onClick={() => setActivePage("how-it-works")}
            aria-label="Return to How It Works"
            className="absolute left-6 top-1/2 z-20 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/50 text-2xl text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
          >
            ←
          </button>
        </div>
      </div>
    </section>
  );
}