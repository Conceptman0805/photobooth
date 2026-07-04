"use client";

import { useEffect, useState } from "react";

export default function HowItWorks() {
    const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const [zoomProgress, setZoomProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [mobileEntered, setMobileEntered] = useState(false);

  useEffect(() => {
    const updateViewportMode = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    updateViewportMode();
    window.addEventListener("resize", updateViewportMode);

    const closeFlippedCards = () => {
      setFlippedCard(null);
    };

    const handleScroll = () => {
      const section = document.getElementById("how-it-works");
      if (!section) return;

      if (window.innerWidth < 1024) {
        const rect = section.getBoundingClientRect();
        const isEntering = rect.top < window.innerHeight * 0.85;
        setMobileEntered(isEntering);

        const hasLeftSection =
          rect.bottom <= 0 || rect.top >= window.innerHeight;
        if (hasLeftSection) setFlippedCard(null);
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const rawProgress = (viewportHeight - rect.top) / viewportHeight;
      const progress = Math.min(Math.max(rawProgress, 0), 1);
      setZoomProgress(progress);

      const hasLeftSection = rect.bottom <= 0 || rect.top >= window.innerHeight;

      if (hasLeftSection) {
        setFlippedCard(null);
      }
    };

    window.addEventListener("show-gallery", closeFlippedCards);
    window.addEventListener("show-experiences", closeFlippedCards);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("show-gallery", closeFlippedCards);
      window.removeEventListener("show-experiences", closeFlippedCards);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateViewportMode);
    };
  }, []);
  const contentScale = 1.28 - zoomProgress * 0.28;
  const contentOpacity = 0.65 + zoomProgress * 0.35;
  const responsiveScale = isDesktop ? contentScale : mobileEntered ? 1 : 1.08;
  const responsiveOpacity = isDesktop ? contentOpacity : mobileEntered ? 1 : 0;
  return (
    <section
  id="how-it-works"
  className="relative bg-black text-white lg:h-[160vh]"
>
      <div className="px-6 py-24 lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden lg:py-12 lg:flex lg:items-center">
        <div
          className="max-w-7xl mx-auto w-full will-change-transform transition-[transform,opacity] duration-700 ease-out lg:duration-300"
          style={{
            transform: `scale(${responsiveScale})`,
            opacity: responsiveOpacity,
            transformOrigin: "center center",
          }}
        >
        <p className="uppercase tracking-[0.4em] text-[#D4AF37] text-sm">
          Simple. Private. Automated.
        </p>

        <h2 className="mt-6 font-serif text-4xl md:text-5xl font-bold">
          How It Works
        </h2>

        <p className="mt-6 max-w-2xl text-gray-300 text-lg leading-8">
          Walk in, choose your experience, capture your moments, and take home
          instant printed memories. The entire experience is fully automated.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
  <div
  className="h-[360px] cursor-pointer [perspective:1000px] sm:h-[400px]"
  onClick={() => setFlippedCard(flippedCard === 0 ? null : 0)}
>
  <div
    className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
      flippedCard === 0 ? "[transform:rotateY(180deg)]" : ""
    }`}
  >
    {/* Front */}
    <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/5 p-8 [backface-visibility:hidden]">
      <span className="text-[#D4AF37] text-sm font-semibold">01</span>

      <h3 className="mt-6 text-2xl font-semibold">Walk In</h3>

      <p className="mt-4 text-gray-300 leading-7 ">
        Visit your nearest FrameLab booth. No appointment or photographer
        needed.
      </p>

      <p className="absolute bottom-8 text-sm text-[#D4AF37]">
        <span className="inline-block absolute-bounce">Click to learn more →</span>
      </p>
    </div>

    {/* Back */}
   <div className="absolute inset-0 rounded-2xl border border-gray-200 bg-white text-black p-8 [backface-visibility:hidden] [transform:rotateY(180deg)]">
      <span className="text-[#D4AF37] text-sm font-semibold">01</span>

      <h3 className="mt-6 text-2xl font-semibold">Visit FrameLab</h3>

            <p className="mt-4 text-black-700 leading-7 pb-14">
        Find your nearest FrameLab location and walk in whenever you're ready.
        The experience is completely self-service, so no photographer or staff
        assistance is required.
      </p>

            <p className="absolute bottom-6 left-8 text-sm font-semibold text-[#8B6914]">
        ← Click to go back
      </p>
    </div>
  </div>
</div>

<div
  className="h-[360px] cursor-pointer [perspective:1000px] sm:h-[400px]"
  onClick={() => setFlippedCard(flippedCard === 1 ? null : 1)}
>
  <div
    className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
      flippedCard === 1 ? "[transform:rotateY(180deg)]" : ""
    }`}
  >
    {/* Front */}
    <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/5 p-8 [backface-visibility:hidden]">
      <span className="text-[#D4AF37] text-sm font-semibold">02</span>

      <h3 className="mt-6 text-2xl font-semibold">
        Choose Your Experience
      </h3>

      <p className="mt-4 text-gray-300 leading-7">
        Pick your preferred photo strip or newspaper-style print experience.
      </p>

      <p className="absolute bottom-8 text-sm text-[#D4AF37]">
        Click to learn more →
      </p>
    </div>

    {/* Back */}
    <div className="absolute inset-0 rounded-2xl border border-gray-200 bg-white text-black p-8 [backface-visibility:hidden] [transform:rotateY(180deg)]">
      <span className="text-[#D4AF37] text-sm font-semibold">02</span>

      <h3 className="mt-6 text-2xl font-semibold">
        Pick Your Style
      </h3>

      <p className="mt-4 text-black-700 leading-7 pb-14">
        Choose the experience you want at the booth, from classic photo strips
        to our newspaper-style print. Select the option and quantity that suits
        you before starting your photo session.
      </p>

      <p className="absolute bottom-6 left-8 text-sm font-semibold text-[#8B6914]">
        ← Click to go back
      </p>
    </div>
  </div>
</div>
  <div
  className="h-[360px] cursor-pointer [perspective:1000px] sm:h-[400px]"
  onClick={() => setFlippedCard(flippedCard === 2 ? null : 2)}
>
  <div
    className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
      flippedCard === 2 ? "[transform:rotateY(180deg)]" : ""
    }`}
  >
    {/* Front */}
    <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/5 p-8 [backface-visibility:hidden]">
      <span className="text-[#D4AF37] text-sm font-semibold">03</span>

      <h3 className="mt-6 text-2xl font-semibold">Strike a Pose</h3>

      <p className="mt-4 text-gray-300 leading-7">
        Step in, pose your way, and capture your moments in complete privacy.
      </p>

      <p className="absolute bottom-8 text-sm text-[#D4AF37]">
        Click to learn more →
      </p>
    </div>

    {/* Back */}
<div className="absolute inset-0 rounded-2xl border border-gray-200 bg-white text-black p-8 [backface-visibility:hidden] [transform:rotateY(180deg)]">
  <span className="text-[#D4AF37] text-sm font-semibold">
    03
  </span>

  <h3 className="mt-6 text-2xl font-semibold">
    Capture Your Moments
  </h3>

  <p className="mt-4 text-black-700 leading-7">
    Step inside the booth and capture your moments your way. Pose alone or
    with friends and enjoy a private, relaxed experience without a
    photographer directing you.
  </p>

  <p className="absolute bottom-6 left-8 text-sm font-semibold text-[#8B6914]">
    ← Click to go back
  </p>
</div>
  </div>
</div>

  <div
  className="h-[360px] cursor-pointer [perspective:1000px] sm:h-[400px]"
  onClick={() => setFlippedCard(flippedCard === 3 ? null : 3)}
>
  <div
    className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
      flippedCard === 3 ? "[transform:rotateY(180deg)]" : ""
    }`}
  >
    {/* Front */}
    <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/5 p-8 [backface-visibility:hidden]">
      <span className="text-[#D4AF37] text-sm font-semibold">04</span>

      <h3 className="mt-6 text-2xl font-semibold">
        Print & Take Home
      </h3>

      <p className="mt-4 text-gray-300 leading-7">
        Receive your printed memories instantly and take them home with you.
      </p>

      <p className="absolute bottom-8 text-sm text-[#D4AF37]">
        Click to learn more →
      </p>
    </div>

    {/* Back */}
    <div className="absolute inset-0 rounded-2xl border border-gray-200 bg-white text-black p-8 [backface-visibility:hidden] [transform:rotateY(180deg)]">
      <span className="text-[#D4AF37] text-sm font-semibold">04</span>

      <h3 className="mt-6 text-2xl font-semibold">
        Take Home Your Memories
      </h3>

      <p className="mt-4 text-black-700 leading-7">
        Once your session is complete, your selected photo prints are produced
        instantly. Collect your memories, take them home, and keep the moments
        that matter.
      </p>

      <p className="absolute bottom-6 left-8 text-sm font-semibold text-[#8B6914]">
        ← Click to go back
      </p>
    </div>
  </div>
</div>
        </div>
        <div className="mt-10 flex justify-center pointer-events-none lg:sticky lg:bottom-6 lg:z-30 lg:mt-6">
          <button
            type="button"
            onClick={() => {
              window.dispatchEvent(new CustomEvent("show-gallery"));

              document
                .getElementById("gallery-experiences-slider")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            aria-label="Scroll to Gallery"
            className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/50 text-2xl text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
          >
            <span className="inline-block animate-bounce">↓</span>
          </button>
        </div>
        </div>
      </div>
    </section>
  );
}