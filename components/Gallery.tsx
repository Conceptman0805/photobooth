export default function Gallery() {
  return (
    <section
  id="gallery"
  className="bg-black text-white py-28 px-8"
>
      <div className="max-w-7xl mx-auto">

        <p className="uppercase tracking-[0.3em] text-[#D4AF37] text-sm">
          Gallery
        </p>

        <h2 className="mt-6 font-serif text-4xl font-bold md:text-5xl">
          Every Picture
          <br />
          Tells a Story.
        </h2>

        <p className="text-gray-400 mt-6 max-w-2xl">
          Beautiful photo strips, unforgettable memories, and premium
          experiences captured in every click.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">

          <div className="h-80 rounded-3xl bg-neutral-800 flex items-center justify-center">
            Photo 1
          </div>

          <div className="h-80 rounded-3xl bg-neutral-800 flex items-center justify-center">
            Photo 2
          </div>

          <div className="h-80 rounded-3xl bg-neutral-800 flex items-center justify-center">
            Photo 3
          </div>

        </div>

      </div>
    </section>
  );
}