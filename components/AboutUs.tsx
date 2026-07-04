"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function AboutUs() {
  const [flippedFounder, setFlippedFounder] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("about");
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const hasLeftSection = rect.bottom <= 0 || rect.top >= window.innerHeight;

      if (hasLeftSection) {
        setFlippedFounder(null);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <section id="about" className="min-h-screen bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-[0.4em] text-[#D4AF37]">
          About Us
        </p>

        <h2 className="mt-6 font-serif text-4xl font-bold md:text-5xl">
          Meet the People Behind FrameLab.
        </h2>

        <div className="mt-10 max-w-3xl space-y-6 text-lg leading-8 text-gray-300">
          <p>
            FrameLab is run by cousins Aniket Panda and Reshma Panda, brought
            together by a shared vision to create a fresh and memorable
            self-photo experience.
          </p>

          <p>
            {/* From shaping the brand and planning locations to operations,
            customer experience, technology, and future growth, they work
            together across every part of FrameLab. What started as an idea is
            being built hands-on, with both founders closely involved in
            turning FrameLab into an experience people will want to return to. */}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div
            className="h-[650px] cursor-pointer [perspective:1000px]"
            onClick={() =>
              setFlippedFounder(flippedFounder === 1 ? null : 1)
            }
          >
            <div
              className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                flippedFounder === 1 ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              <div className="absolute inset-0 flex flex-col rounded-3xl border border-white/10 bg-white/5 p-6 [backface-visibility:hidden] md:p-8">
                <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl">
                  <Image
                    src="/images/Aniket.jpg"
                    alt="Aniket Panda"
                    fill
                    className="object-cover object-[center_1%]"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>

                <div className="pt-7">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
                    Co-Founder
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-semibold">
                    Aniket Panda
                  </h3>
                  <p className="mt-4 text-sm text-[#D4AF37]">
                    Click to know more →
                  </p>
                </div>
              </div>

              <div className="absolute inset-0 flex flex-col justify-center rounded-3xl border border-[#D4AF37]/30 bg-[#D4AF37]/20 p-8 text-white [backface-visibility:hidden] [transform:rotateY(180deg)] md:p-10">
                <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
                  Co-Founder
                </p>
                <h3 className="mt-5 font-serif text-3xl font-semibold">
                  Aniket Panda
                </h3>
                <p className="mt-6 leading-8 text-gray-200">
                  Working hands-on across FrameLab&apos;s brand, operations,
                  technology, customer experience, partnerships, and future
                  growth.
                </p>
              </div>
            </div>
          </div>

          <div
            className="h-[650px] cursor-pointer [perspective:1000px]"
            onClick={() =>
              setFlippedFounder(flippedFounder === 2 ? null : 2)
            }
          >
            <div
              className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                flippedFounder === 2 ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              <div className="absolute inset-0 flex flex-col rounded-3xl border border-white/10 bg-white/5 p-6 [backface-visibility:hidden] md:p-8">
                <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl">
                  <Image
                    src="/images/Reshma.jpg"
                    alt="Reshma Panda"
                    fill
                    className="object-cover object-[center_55%]"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>

                <div className="pt-7">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
                    Co-Founder
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-semibold">
                    Reshma Panda
                  </h3>
                  <p className="mt-4 text-sm text-[#D4AF37]">
                    Click to know more →
                  </p>
                </div>
              </div>

              <div className="absolute inset-0 flex flex-col justify-center rounded-3xl border border-[#D4AF37]/30 bg-[#D4AF37]/20 p-8 text-white [backface-visibility:hidden] [transform:rotateY(180deg)] md:p-10">
                <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
                  Co-Founder
                </p>
                <h3 className="mt-5 font-serif text-3xl font-semibold">
                  Reshma Panda
                </h3>
                <p className="mt-6 leading-8 text-gray-200">
                  Working hands-on across FrameLab&apos;s brand, operations,
                  customer experience, planning, partnerships, and future
                  growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}