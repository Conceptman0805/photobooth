"use client";

import { useEffect, useState } from "react";
import Gallery from "@/components/Gallery";
import Experiences from "@/components/Experiences";

export default function GalleryExperiencesSlider() {
  const [activePage, setActivePage] = useState<"gallery" | "experiences">(
    "gallery"
  );

  useEffect(() => {
    const showGallery = () => {
      setActivePage("gallery");
    };

    const showExperiences = () => {
      setActivePage("experiences");
    };

    window.addEventListener("show-gallery", showGallery);
    window.addEventListener("show-experiences", showExperiences);

    return () => {
      window.removeEventListener("show-gallery", showGallery);
      window.removeEventListener("show-experiences", showExperiences);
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
      <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-black/60 px-4 py-3 backdrop-blur-sm">
        <button
          type="button"
          onClick={() => setActivePage("gallery")}
          aria-label="Open Gallery"
          className={`h-2.5 rounded-sm transition-all duration-300 ${
            activePage === "gallery"
              ? "w-10 bg-[#D4AF37]"
              : "w-6 bg-white/30 hover:bg-white/60"
          }`}
        />

        <button
          type="button"
          onClick={() => setActivePage("experiences")}
          aria-label="Open Experiences"
          className={`h-2.5 rounded-sm transition-all duration-300 ${
            activePage === "experiences"
              ? "w-10 bg-[#D4AF37]"
              : "w-6 bg-white/30 hover:bg-white/60"
          }`}
        />
      </div>
    </section>
  );
}