import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import React from 'react'
 function ContactSection() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10">

        <div className="bg-[#0D3B3C] text-white rounded-lg p-8 space-y-8 shadow-md">
          <h2 className="text-xl font-semibold mb-4">Contact Info</h2>

          <div className="flex items-start gap-4">
            <div className="bg-white text-[#0D3B3C] p-3 rounded-full">
              <FaMapMarkerAlt size={20} />
            </div>
            <div>
              <h4 className="font-bold">Our Location</h4>
              <p className="text-sm">
                75/11, Rajpur Road, Ravindrapuri,<br />
                Near Raj Plaza, Dilaram Chowk,<br />
                Dehradun, Uttarakhand
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-white text-[#0D3B3C] p-3 rounded-full">
              <FaPhoneAlt size={20} />
            </div>
            <div>
              <h4 className="font-bold">Phone Number</h4>
              <p className="text-sm">+91-8899169539</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-white text-[#0D3B3C] p-3 rounded-full">
              <FaEnvelope size={20} />
            </div>
            <div>
              <h4 className="font-bold">Email Address</h4>
              <p className="text-sm">info@sarcTechnology.com</p>
            </div>
          </div>
        </div>

        {/* Right Side – Contact Form */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-2">Get In Touch</h2>
          <p className="text-sm text-gray-500 mb-6">
            *All fields are mandatory. Kindly fill the correct data
          </p>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <select className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>Select Service</option>
              <option>SEO</option>
              <option>Social Media Marketing</option>
              <option>Google Ads</option>
            </select>

            <button
              type="submit"
              className="bg-lime-400 hover:bg-lime-500 text-black font-semibold px-6 py-2 rounded-md inline-flex items-center gap-2 transition"
            >
              Submit <FaArrowRight />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
export default ContactSection;

