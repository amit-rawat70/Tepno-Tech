import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="bg-[#0f3d3d] text-white px-4 py-3   text-4xl ">
        <div className="max-w-5xl mx-auto flex items-center justify-between">

          <div className="flex items-center space-x-2">
            <div className="bg-purple-700 px-2 py-1 rounded">
              <span className="text-lime-400 text-2xl font-bold italic">St</span>
            </div>
            <span className="text-lime-400 text-4xl font-bold ">Tepno</span>
            <span className="font-bold text-4xl ">Tech</span>
          </div>

          <div className="hidden md:flex items-center text-lg space-x-6">
            <Link to="/" className="hover:text-lime-400">Home</Link>
            <Link to="/about" className="hover:text-lime-400">About</Link>
            <Link to="/services" className="hover:text-lime-400">Services</Link>
            <Link to="/contact" className="hover:text-lime-400">Contact Us</Link>
            <Link to="/Marketing" className="hover:text-lime-400">Best Digital Marketing Company</Link>
          
            <button className="bg-lime-400 text-black px-4 py-1 rounded hover:bg-lime-300">
              Portfolio →
            </button>
          </div>


          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="flex flex-col items-start mt-3 space-y-2 md:hidden">
            <Link to="/" className="hover:text-lime-400">Home</Link>
            <Link to="/about" className="hover:text-lime-400">About</Link>
            <Link to="/services" className="hover:text-lime-400">Services</Link>
            <Link to="/contact" className="hover:text-lime-400">Contact Us</Link>
            <Link to="/Marketing" className="hover:text-lime-400">Best Digital Marketing Company</Link>

            <button className="bg-lime-400 text-black px-4 py-1 rounded hover:bg-lime-300">
              Portfolio →
            </button>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;
