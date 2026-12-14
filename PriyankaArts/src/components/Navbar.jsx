import logo from "../../img/logo.png"

function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6">
      <a href="/" className="flex items-center">
        <img
          src={logo}
          alt="Priyanka Arts"
          className="h-20 w-auto object-contain"
        />
      </a>


      <div className="hidden md:flex items-center gap-9 text-sm">
        <a href="#" className="hover:opacity-60">Home</a>
        <a href="#gallery" className="hover:opacity-60">Gallery</a>
        <a href="#about" className="hover:opacity-60">About</a>
        <a href="#commission" className="hover:opacity-60">Commission</a>
        <a href="#contact" className="hover:opacity-60">Contact</a>
      </div>

      <a
        href="#contact"
        className="border border-black rounded-full px-5 py-2 text-sm hover:bg-black hover:text-white transition"
      >
        Let's Talk →
      </a>
    </nav>
  );
}
export default Navbar