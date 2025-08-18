import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const WebDeveloper = () => {
  return (
    <div className="bg-white text-gray-800">

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="text-2xl md:text-3xl font-bold text-center text-blue-800">
          Web Development Company India - Your Vision,<br /> Our Expertise
        </h1>

        <p className="mt-6 text-gray-600 leading-relaxed text-justify">
          With over 15 years of experience, SARC Technology is the best web development company in Dehradun,
          known for transforming your vision into powerful digital solutions. We have successfully delivered
          hundreds of projects across various industries for clients locally and internationally. Our strong
          portfolio and 92% client retention rate demonstrate our commitment to high-quality work and customer
          satisfaction.
        </p>

        <p className="mt-4 text-gray-600 leading-relaxed text-justify">
          As a leading website designing company and web development company in Dehradun, we utilize the latest
          technologies such as React, Angular, Vue.js, Node.js, Progressive Web Apps (PWAs), and headless CMS to
          build websites that are fast, scalable, and secure. Our responsive designs ensure seamless performance
          across all devices, integrating features like AI tools, automation, and easy third-party integrations
          to enhance user engagement and boost conversions.
        </p>

        <p className="mt-4 text-gray-600 leading-relaxed text-justify">
          Our comprehensive web development services help your business stand out and strengthen your brand
          identity. We create visually appealing, user-friendly websites equipped with modern functionalities like
          voice search, chatbots, and API connections to deliver an exceptional user experience.
        </p>

        <p className="mt-4 text-gray-600 leading-relaxed text-justify">
          Whether you require an eCommerce platform, blog, or corporate website, SARC Technology as the best web
          development company in Dehradun has the expertise to bring your ideas to life. Partner with us to build
          an effective online presence that supports your growth, no matter your industry or business size.
        </p>

        <p className="mt-4 text-gray-600 leading-relaxed text-justify">
          In addition, we offer full website maintenance services, including regular backups, security updates,
          and performance monitoring, providing a complete web development package to keep your digital presence
          competitive and up-to-date.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
 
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
          <p className="text-xs text-gray-500 mb-4">*All fields are mandatory. Kindly fill the correct data</p>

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

export default WebDeveloper;
