export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        <h1 className="text-2xl font-bold text-white">
          FrameLab
        </h1>

        <div className="hidden md:flex gap-8 text-gray-300">

          <a href="#">Home</a>

          <a href="#">Gallery</a>

          <a href="#">Pricing</a>

          <a href="#">Contact</a>

        </div>

      </div>
    </nav>
  );
}