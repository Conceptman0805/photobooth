"use client";

import { useState } from "react";

export default function Locations() {
  const [flippedLocation, setFlippedLocation] = useState<number | null>(null);
  return (
    <section
      id="locations"
      className="min-h-screen bg-black px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm uppercase tracking-[0.4em] text-[#D4AF37]">
          Locations
        </p>

        <h2 className="mt-6 font-serif text-4xl font-bold md:text-5xl">
          Find Your FrameLab
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
          FrameLab is coming closer to you. Discover our upcoming self-service
          photo booth locations and get ready to capture your moments.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Bhubaneswar Tile */}
          <div
            className="h-[360px] cursor-pointer [perspective:1000px]"
            onClick={() =>
              setFlippedLocation(flippedLocation === 1 ? null : 1)
            }
          >
            <div
              className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                flippedLocation === 1 ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-8 [backface-visibility:hidden] md:p-10">
                <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
                  Opening Soon
                </p>

                <div>
                  <p className="text-sm text-gray-500">01</p>
                  <h3 className="mt-3 text-3xl font-semibold">Bhubaneswar</h3>
                </div>

                <p className="text-sm text-[#D4AF37]">Click to explore →</p>
              </div>

              <div className="absolute inset-0 flex flex-col justify-center rounded-3xl border border-[#D4AF37]/30 bg-[#D4AF37]/20 p-8 text-white [backface-visibility:hidden] [transform:rotateY(180deg)] md:p-10">
                <p className="text-xs uppercase tracking-[0.3em]">Coming Soon</p>
                <h3 className="mt-5 text-3xl font-semibold">Bhubaneswar</h3>
                <p className="mt-5 leading-8 text-gray-200">
                  At Romeo Lane, Plot No. 457/1952, Kanan Vihar,
                  Chandrasekharpur, Bhubaneswar, Odisha 751023.
                </p>
              </div>
            </div>
          </div>

          {/* Berhampur Tile */}
          <div
            className="h-[360px] cursor-pointer [perspective:1000px]"
            onClick={() =>
              setFlippedLocation(flippedLocation === 2 ? null : 2)
            }
          >
            <div
              className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                flippedLocation === 2 ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-8 [backface-visibility:hidden] md:p-10">
                <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">
                  Opening Soon
                </p>

                <div>
                  <p className="text-sm text-gray-500">02</p>
                  <h3 className="mt-3 text-3xl font-semibold">Berhampur</h3>
                </div>

                <p className="text-sm text-[#D4AF37]">Click to explore →</p>
              </div>

              <div className="absolute inset-0 flex flex-col justify-center rounded-3xl border border-[#D4AF37]/30 bg-[#D4AF37]/20 p-8 text-white [backface-visibility:hidden] [transform:rotateY(180deg)] md:p-10">
                <p className="text-xs uppercase tracking-[0.3em]">Coming Soon</p>
                <h3 className="mt-5 text-3xl font-semibold">Berhampur</h3>
                <p className="mt-5 leading-8 text-gray-200">
                  At HB Complex, in front of Head Post Office, Old Bus Stand,
                  Berhampur, Odisha 760001.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="mx-auto mt-24 max-w-7xl border-t border-white/10 pt-8 text-center">
        <p className="text-sm text-[#D4AF37]">
          © 2026 FrameLab. All rights reserved.
        </p>
      </footer>
    </section>
  );
}