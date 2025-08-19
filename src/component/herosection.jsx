import React from "react";
import image from "../assets/image.png";
import { FiPhoneCall, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

function HeroSection() {
  return (
    <section className="bg-[#0f3d3d] text-white">
      <div className="max-w-5xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center">
        
        {/* Left Side */}
        <div className="flex-1 space-y-4">
          <span className="bg-lime-500/90 text-black px-4 py-1 rounded-full text-sm font-semibold">
            Top #1 SEO & Marketing Agency
          </span>

          <h1 className="text-3xl md:text-4xl font-bold mt-5 leading-tight">
            Best Company For <br />
            Digital Marketing & <br />
            Website Development <br />
            In Dehradun, India
          </h1>

          {/* Social Icons */}
          <div className="flex space-x-3 mt-6">
            <a
              href="#"
              className="bg-green-500 w-12 h-12 flex items-center justify-center rounded-full hover:scale-105 transition"
            >
              <FaWhatsapp size={24} />
            </a>
            <a
              href="#"
              className="bg-blue-500 w-12 h-12 flex items-center justify-center rounded-full hover:scale-105 transition"
            >
              <FaPhoneAlt size={22} />
            </a>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button className="text-black font-semibold px-6 py-3 rounded-lg flex items-center gap-2 bg-lime-400 hover:bg-gray-100 transition">
              Call Now <FiPhoneCall size={20} />
            </button>
            <button className="border border-lime-400 text-lime-400 font-semibold px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-lime-400 hover:text-black transition">
              Explore More <FiArrowUpRight size={20} />
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex-1 mt-10  flex justify-center">
          <img
            src={image}
            alt="Digital Marketing"
            className="w-[400px] md:max-w-lg"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
