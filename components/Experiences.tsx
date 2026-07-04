export default function Experiences() {
  return (
    <section className="min-h-screen bg-black text-white px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <p className="uppercase tracking-[0.4em] text-[#D4AF37] text-sm">
          Choose Your Experience
        </p>

        <h2 className="mt-6 font-serif text-4xl md:text-5xl font-bold">
          Make It Yours
        </h2>

        <p className="mt-6 max-w-2xl text-gray-300 text-lg leading-8">
          From timeless photo strips to our signature newspaper-style prints,
          choose how you want to capture and take home your FrameLab moments.
        </p>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
  {/* Photo Strips */}
  <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
    <p className="uppercase tracking-[0.3em] text-[#D4AF37] text-xs">
      Classic Experience
    </p>

    <h3 className="mt-5 text-3xl font-semibold">
      Photo Strips
    </h3>

    <p className="mt-5 text-gray-300 leading-8">
      Step into the booth, capture your favorite moments, and take home
      timeless photo strips printed instantly.
    </p>

    <div className="mt-8 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <span className="text-gray-300">2 Piece Strip</span>
        <span className="font-semibold">₹99</span>
      </div>

      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <span className="text-gray-300">4 Piece Strip</span>
        <span className="font-semibold">₹199</span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-gray-300">6 Piece Strip</span>
        <span className="font-semibold">₹299</span>
      </div>
    </div>
  </div>

  {/* Newspaper Edition */}
  <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
    <p className="uppercase tracking-[0.3em] text-[#D4AF37] text-xs">
      Signature Experience
    </p>

    <h3 className="mt-5 text-3xl font-semibold">
      Newspaper Edition
    </h3>

    <p className="mt-5 text-gray-300 leading-8">
      Turn your FrameLab moment into a personalized newspaper-style print
      designed to make your memories stand out.
    </p>

    <div className="mt-8 border-t border-white/10 pt-6">
      <div className="flex items-center justify-between">
        <span className="text-gray-300">Newspaper Print</span>
        <span className="font-semibold">₹150</span>
      </div>
    </div>
  </div>
</div>
      </div>
    </section>
  );
}