"use client";

export default function Hero() {
  return (
    <main
  id="home"
  className="relative min-h-screen bg-cover bg-[center_right] bg-no-repeat text-white flex items-center justify-center px-6 pt-20"
  style={{ backgroundImage: "url('/images/Hero.jpg')" }}
>
    <div className="absolute inset-0 bg-black/70"></div>
      <section className="relative z-10 w-full max-w-7xl mx-auto px-6 min-h-[80vh] flex items-center">
        <div className="max-w-2xl text-left lg:ml-24 flex flex-col gap-8">
        <p className="mt-16 uppercase tracking-[0.4em] text-[#D4AF37] text-sm">
          Premium Retro Photo Booth
        </p>

       <h1 className="font-serif text-5xl md:text-6xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
          <span className="block text-white">
             Every Moment
          </span>

          <span className="block text-[#D4AF37] italic">
             Deserves to
          </span>

          <span className="block text-white">
            Be Printed.
          </span>
        </h1>

       <p className="text-gray-200 text-lg md:text-xl max-w-2xl leading-9 font-light tracking-wide">
          Step into a fully automated self-photo booth, capture your moments,
          and take home instant printed memories. No photographer. No waiting.
          Just you and your moments.
       </p>

        <div className="mt-15 inline-flex flex-col">
  <div className="flex gap-5">
    <a
       href="#locations"
       className="rounded-full bg-white text-black px-8 py-5 font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
    >
       Find a Booth
   </a>

    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("show-experiences"));

        document
          .getElementById("gallery-experiences-slider")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className="rounded-full border border-white px-8 py-5 cursor-pointer transition-all duration-300 hover:bg-white hover:text-black hover:shadow-xl"
    >
      See Experiences
    </button>
  </div>

  <button
  type="button"
  onClick={() => {
    const section = document.getElementById("how-it-works");

    if (section) {
      const navbarOffset = 80;
      const sectionTop =
        section.getBoundingClientRect().top + window.scrollY - navbarOffset;

      window.scrollTo({
        top: sectionTop,
        behavior: "smooth",
      });
    }
  }}
  className="mt-4 self-center flex flex-col items-center text-gray-300 hover:text-white transition"
>
  <span className="animate-bounce text-2xl">↓</span>

  <p className="mt-2 text-sm tracking-wide text-center">
    Scroll to Explore
  </p>
</button>
</div>
        </div>
        
      </section>
    </main>
  );
}