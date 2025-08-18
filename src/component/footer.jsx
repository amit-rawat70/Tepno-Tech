import React from 'react';
import {
  FaInstagram, FaGoogle, FaFacebookF, FaTwitter,
  FaLinkedinIn, FaWhatsapp, FaYoutube, FaPinterestP,
  FaMapMarkerAlt, FaEnvelope, FaPhone
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  // 👇 Function to scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <footer className="bg-white py-10 border-t text-sm text-gray-700">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4">
        
        {/* Company Info */}
        <div>
          <h2 className="text-xl font-bold">
            <span className="text-lime-600">SARC</span> Technology
          </h2>

          <div className="mt-4 flex flex-col gap-2">
            <Link to="/Marketing" onClick={scrollToTop} className="hover:text-lime-400">Best Digital Marketing Company</Link>
            <Link to="/SeoSection" onClick={scrollToTop} className="hover:text-lime-600">SEO Company in Dehradun</Link>
            <Link to="/WebDeveloper" onClick={scrollToTop} className="hover:text-lime-600">Website Development</Link>
            <Link to="/Hosting" onClick={scrollToTop} className="hover:text-lime-600">Web Hosting</Link>
          </div>

          <div className="flex gap-3 mt-4 text-lg">
            <Link onClick={scrollToTop} className="hover:text-lime-600"><FaInstagram /></Link>
            <Link onClick={scrollToTop} className="hover:text-lime-600"><FaGoogle /></Link>
            <Link onClick={scrollToTop} className="hover:text-lime-600"><FaFacebookF /></Link>
            <Link onClick={scrollToTop} className="hover:text-lime-600"><FaTwitter /></Link>
            <Link onClick={scrollToTop} className="hover:text-lime-600"><FaLinkedinIn /></Link>
            <Link onClick={scrollToTop} className="hover:text-lime-600"><FaWhatsapp /></Link>
            <Link onClick={scrollToTop} className="hover:text-lime-600"><FaYoutube /></Link>
            <Link onClick={scrollToTop} className="hover:text-lime-600"><FaPinterestP /></Link>
          </div>
        </div>

        {/* More Services */}
        <div>
          <h3 className="font-semibold text-lg mb-4">More Services</h3>
          <div className="flex flex-col gap-2">
            <Link  to="/AdsManagement" onClick={scrollToTop} className="hover:text-lime-600">Ads Management Services</Link>
            <Link to="/Socialmarketing"   onClick={scrollToTop} className="hover:text-lime-600">Social Media Marketing</Link>
            <Link onClick={scrollToTop} className="hover:text-lime-600">ONLINE Marketing</Link>
            <Link to="/Marketing" onClick={scrollToTop} className="hover:text-lime-600">Best Digital Marketing Company</Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
          <div className="flex flex-col gap-2">
            <Link to="/" onClick={scrollToTop} className="hover:text-lime-400">Home</Link>
            <Link to="/about" onClick={scrollToTop} className="hover:text-lime-400">About</Link>
            <Link to="/services" onClick={scrollToTop} className="hover:text-lime-400">Services</Link>
            <Link to="/Career" onClick={scrollToTop} className="hover:text-lime-600">Career</Link>
            <Link onClick={scrollToTop} className="hover:text-lime-600">Our Blogs</Link>
            <Link to="/contact" onClick={scrollToTop} className="hover:text-lime-600">Contact Us</Link>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Have a Questions?</h3>
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-2">
              <FaMapMarkerAlt className="mt-1" />
              <span className="hover:text-lime-600">
                75/11, Rajpur Road, Ravindrapuri, Near Raj Plaza, Dilaram Chowk,<br />
                Dehradun, Uttarakhand
              </span>
            </div>
            <div className="flex items-center gap-2">
              <FaEnvelope />
              <Link to="mailto:info@sarcTechnology.com" onClick={scrollToTop} className="hover:text-lime-600">
                info@sarcTechnology.com
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <FaPhone />
              <Link to="tel:+918899169539" onClick={scrollToTop} className="hover:text-lime-600">
                +91-8899169539
              </Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
