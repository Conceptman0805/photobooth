export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

<a
  href="#home"
  className="text-3xl font-extrabold tracking-tight text-white hover:text-gray-300 transition duration-300"
>
  FrameLab
</a>

        <div className="hidden md:flex items-center gap-8 text-gray-300">

        <a
           href="#home"
           className="hover:text-white transition duration-300"
        >
                Home
         </a>

          <a
  href="#gallery"
  className="hover:text-white transition duration-300"
>
  Gallery
</a>
          <a
  href="#pricing"
  className="hover:text-white transition duration-300"
>
  Pricing
</a>

<a
  href="#contact"
  className="hover:text-white transition duration-300"
>
  Contact
</a>
<a
  href="#contact"
  className="rounded-full bg-white text-black px-5 py-2 font-semibold transition-all duration-300 hover:scale-105 hover:bg-gray-200"
>
  Book Now
</a>

        </div>

      </div>
    </nav>
  );
}