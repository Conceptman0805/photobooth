import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <section className="text-center px-6">
          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            Every Moment
            <br />
            Deserves To Be Printed.
          </h1>

          <p className="mt-8 text-gray-400 text-xl max-w-2xl mx-auto">
            Odisha's Premium Retro Photo Booth Experience.
          </p>

          <button className="mt-10 rounded-full bg-white text-black px-8 py-4 font-semibold hover:scale-105 transition duration-300">
            Coming Soon
          </button>
        </section>
      </main>
    </>
  );
}