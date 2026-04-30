import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between p-6 max-w-9/10 mx-auto">
      <img src="images/logo.svg" alt="" />

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 ">
        <li className="cursor-pointer">Pricing</li>
        <li className="cursor-pointer">Product</li>
        <li className="cursor-pointer">About Us</li>
        <li className="cursor-pointer">Careers</li>
        <li className="cursor-pointer">Community</li>
      </ul>

      {/* Button */}
      <button className="hidden md:block bg-orange-500 text-white px-5 py-2 rounded-full cursor-pointer">
        Get Started
      </button>

      {/* Mobile Menu Button */}
      <button className="md:hidden" onClick={() => setOpen(!open)}>
        <img src="/images/icon-hamburger.svg" alt="" />
      </button>

      {/* Mobile Dropdown (overlay style) */}
      {open && (
        <div className="absolute top-20 left-0 z-10 w-full bg-white shadow-lg p-6 flex flex-col items-center gap-4 md:hidden">
          <p className="cursor-pointer">Pricing</p>
          <p className="cursor-pointer">Product</p>
          <p className="cursor-pointer">About Us</p>
          <p className="cursor-pointer">Careers</p>
          <p className="cursor-pointer">Community</p>
        </div>
      )}
    </nav>
  );
}
export default Navbar