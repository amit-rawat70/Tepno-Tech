import React from "react";
import { FaCheckCircle, FaServer, FaWordpress } from "react-icons/fa";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
const Hosting = () => {
  return (
    <div className="bg-white text-gray-800">

      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-700">
          Web Hosting Price Plans
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
 
          <div className="bg-purple-50 border rounded-lg p-6 shadow hover:shadow-lg transition">
            <div className="flex items-center gap-2">
              <FaServer className="text-purple-700 text-xl" />
              <h3 className="font-semibold text-gray-800">Web Hosting Starter</h3>
            </div>
            <p className="text-sm text-gray-500">1 website, 10 GB NVMe storage</p>
            <p className="text-2xl font-bold text-purple-700 mt-4">
              ₹89.00 <span className="text-base">/monthly</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> 1 website</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> 10 GB NVMe storage</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> cPanel</li>
            </ul>
          </div>

          <div className="bg-purple-100 border rounded-lg p-6 shadow hover:shadow-lg transition">
            <div className="flex items-center gap-2">
              <FaServer className="text-purple-700 text-xl" />
              <h3 className="font-semibold text-gray-800">Web Hosting Economy</h3>
            </div>
            <p className="text-sm text-gray-500">25 GB NVMe storage</p>
            <p className="text-2xl font-bold text-purple-700 mt-4">
              ₹219.00 <span className="text-base">/monthly</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> 25 GB NVMe storage</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Free domain*</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Free SSL Certificate - 1 year</li>
            </ul>
          </div>

          <div className="bg-purple-200 border rounded-lg p-6 shadow hover:shadow-lg transition">
            <div className="flex items-center gap-2">
              <FaServer className="text-purple-700 text-xl" />
              <h3 className="font-semibold text-gray-800">Web Hosting Deluxe</h3>
            </div>
            <p className="text-sm text-gray-500">10 websites</p>
            <p className="text-2xl font-bold text-purple-700 mt-4">
              ₹329.00 <span className="text-base">/monthly</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Free domain*</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Free SSL for all websites</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Host 10 websites</li>
            </ul>
          </div>

          <div className="bg-purple-300 border rounded-lg p-6 shadow hover:shadow-lg transition">
            <div className="flex items-center gap-2">
              <FaServer className="text-purple-700 text-xl" />
              <h3 className="font-semibold text-gray-800">Web Hosting Ultimate</h3>
            </div>
            <p className="text-sm text-gray-500">75 GB NVMe storage</p>
            <p className="text-2xl font-bold text-purple-700 mt-4">
              ₹399.00 <span className="text-base">/monthly</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> 75 GB NVMe storage</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Free, unlimited SSL for websites</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-700">
          Choose your Managed <span className="text-purple-700">WordPress Hosting</span> plan
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-gray-50 border rounded-lg p-6 shadow hover:shadow-lg transition">
            <div className="flex items-center gap-2">
              <FaWordpress className="text-blue-600 text-xl" />
              <h3 className="font-semibold text-gray-800">Managed WordPress Basic</h3>
            </div>
            <p className="text-sm text-gray-500">Best for simple sites</p>
            <p className="text-2xl font-bold text-gray-700 mt-4">₹329.00 <span className="text-base">/monthly</span></p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> 10 GB NVMe storage</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Weekly backups</li>
            </ul>
          </div>

          <div className="bg-blue-600 text-white border rounded-lg p-6 shadow hover:shadow-lg transition">
            <div className="flex items-center gap-2">
              <FaWordpress className="text-white text-xl" />
              <h3 className="font-semibold">Managed WordPress Deluxe</h3>
            </div>
            <p className="text-sm">Best for growing sites</p>
            <p className="text-2xl font-bold mt-4">₹499.00 <span className="text-base">/monthly</span></p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2"><FaCheckCircle className="text-lime-300" /> 25 GB NVMe storage</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-lime-300" /> Daily automatic backups</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-lime-300" /> Staging site</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-lime-300" /> CDN for performance</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-lime-300" /> SEO Optimizer</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-lime-300" /> Email accounts</li>
            </ul>
          </div>

          <div className="bg-gray-50 border rounded-lg p-6 shadow hover:shadow-lg transition">
            <div className="flex items-center gap-2">
              <FaWordpress className="text-blue-600 text-xl" />
              <h3 className="font-semibold text-gray-800">Managed WordPress Ultimate</h3>
            </div>
            <p className="text-sm text-gray-500">Our best plan</p>
            <p className="text-2xl font-bold text-gray-700 mt-4">₹849.00 <span className="text-base">/monthly</span></p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> 30 GB NVMe storage</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Smart plugin manager</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> WooCommerce ready</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Malware scanner</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Priority Support</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Cloud Backups Pro</li>
              <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Transactions boost</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left - Contact Info */}
        <div className="bg-black text-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
          <ul className="space-y-6 text-sm">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-xl mt-1 text-lime-400" />
              <span>
                75/11, Rajpur Road, Ravindrapuri, <br />
                Near Raj Plaza, Dilaram Chowk, <br />
                Dehradun, Uttarakhand
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-xl text-lime-400" />
              <span>+91-7037234808</span>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-xl text-lime-400" />
              <span>info@sarcTechnology.com</span>
            </li>
          </ul>
        </div>

        <div className="bg-white border rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-2">Get In Touch</h3>
          <p className="text-xs text-gray-500 mb-4">
            *All fields are mandatory. Kindly fill the correct data
          </p>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-lime-400 outline-none"
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-lime-400 outline-none"
              required
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-lime-400 outline-none"
              required
            />
            <select
              className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-lime-400 outline-none"
              required
            >
              <option>Select Service</option>
              <option>Web Development</option>
              <option>SEO Services</option>
              <option>Digital Marketing</option>
              <option>Hosting</option>
            </select>

            <button
              type="submit"
              className="bg-lime-500 hover:bg-lime-600 text-white px-6 py-2 rounded-md flex items-center gap-2"
            >
              <span>Submit</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Hosting;
