"use client";

import { useEffect, useRef, useState } from "react";
import Gallery from "@/components/Gallery";
import Experiences from "@/components/Experiences";

export default function GalleryExperiencesSlider() {
  const [activePage, setActivePage] = useState<"gallery" | "experiences">(
    "gallery"
  );
  const ignoreProgrammaticScroll = useRef(false);

  useEffect(() => {
    const showGallery = () => {
      ignoreProgrammaticScroll.current = true;
      setActivePage("gallery");
      window.setTimeout(() => {
        ignoreProgrammaticScroll.current = false;
      }, 800);
    };

    const showExperiences = () => {
      ignoreProgrammaticScroll.current = true;
      setActivePage("experiences");
      window.setTimeout(() => {
        ignoreProgrammaticScroll.current = false;
      }, 800);
    };

    window.addEventListener("show-gallery", showGallery);
    window.addEventListener("show-experiences", showExperiences);

    const handleWheel = () => {
      if (ignoreProgrammaticScroll.current) return;
      setActivePage("gallery");
    };

    window.addEventListener("wheel", handleWheel, { passive: true });

    return () => {
      window.removeEventListener("show-gallery", showGallery);
      window.removeEventListener("show-experiences", showExperiences);
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <section
      id="gallery-experiences-slider"
      className="relative overflow-hidden bg-black"
    >
      <div
        className={`flex w-[200%] transition-transform duration-700 ease-in-out ${
          activePage === "experiences"
            ? "-translate-x-1/2"
            : "translate-x-0"
        }`}
      >
        {/* Gallery */}
        <div className="relative w-1/2 shrink-0">
          <Gallery />

          <button
            type="button"
            onClick={() => setActivePage("experiences")}
            aria-label="Open Experiences"
            className="absolute right-6 top-1/2 z-20 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/50 text-2xl text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
          >
            <span className="inline-block animate-arrow-right">→</span>
          </button>
        </div>

        {/* Experiences */}
        <div className="relative w-1/2 shrink-0">
          <Experiences />

          <button
            type="button"
            onClick={() => setActivePage("gallery")}
            aria-label="Return to Gallery"
            className="absolute left-6 top-1/2 z-20 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/50 text-2xl text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
          >
            <span className="inline-block animate-arrow-left">←</span>
          </button>
        </div>
      </div>
    </section>
  );
}