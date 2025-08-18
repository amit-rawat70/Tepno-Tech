import React from "react";
import seoImage from "../assets/cards1.webp";
import auditImage from "../assets/card2.webp";
import image1 from "../assets/card3.webp"; // for PPC section
import image2 from "../assets/card4.webp"; // for PPC section
import team1 from "../assets/card5.webp"; // for Email section
import team2 from "../assets/card6.webp"; // for Email section

const Marketing = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 space-y-20">

      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-center text-purple-700">
          Digital Marketing Services in India
        </h2>
        <p className="mt-4 text-center text-gray-700 max-w-4xl mx-auto leading-relaxed">
          Looking for the best <strong>digital marketing company in DEHRADUN</strong> to boost your brand’s online visibility and accelerate business growth?
          We design customized strategies that increase website traffic, generate quality leads, and maximize conversions.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
        <div className="relative flex gap-6">
          <span className="absolute -top-4 -left-4 text-purple-600 text-3xl font-bold">+</span>
          <img
            src={seoImage}
            alt="SEO Services"
            className="w-48 h-72 object-cover rounded-[50%/30%] shadow-lg"
          />
          <img
            src={auditImage}
            alt="SEO Audit"
            className="w-48 h-72 object-cover rounded-[50%/30%] shadow-lg"
          />
          <span className="absolute -bottom-4 -right-4 text-purple-600 text-4xl">✱</span>
        </div>

        <div className="max-w-lg">
          <h5 className="font-bold text-lg">SEO Services in India</h5>
          <p className="text-gray-700 mt-2 leading-relaxed">
            In-depth keyword research, on-page and technical SEO, content optimization, link building, and competitor analysis
            to boost your organic traffic and search visibility.
          </p>

          <h5 className="font-bold text-lg mt-6">Social Media Marketing Services in India</h5>
          <p className="text-gray-700 mt-2 leading-relaxed">
            Engaging campaigns across Facebook, Instagram, LinkedIn, and Twitter
            to grow your brand awareness and customer engagement.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-xl font-bold mb-2">Pay-Per-Click (PPC) Advertising</h2>
          <p className="text-sm text-gray-600 mb-6">
            Get instant traffic and measurable ROI with targeted PPC campaigns.
          </p>
          <h2 className="text-xl font-bold mb-2">Content Marketing</h2>
          <p className="text-sm text-gray-600">
            Develop compelling content strategies that attract and retain your ideal audience.
          </p>
        </div>

        <div className="relative flex justify-center items-center gap-6">
          <span className="absolute -top-4 -left-4 text-purple-500 text-3xl">✱</span>
          <div className="w-44 h-72 rounded-[50%/30%] overflow-hidden shadow-lg">
            <img src={image1} alt="Laptop and notes" className="w-full h-full object-cover" />
          </div>
          <div className="w-44 h-72 rounded-[50%/30%] overflow-hidden shadow-lg">
            <img src={image2} alt="Team discussing" className="w-full h-full object-cover" />
          </div>
          <span className="absolute -bottom-4 -right-4 text-purple-500 text-4xl">✱</span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start justify-between space-y-12 md:space-y-0">
        <div className="relative flex space-x-4 md:w-1/2 justify-center">
          <div className="w-44 h-72 rounded-full overflow-hidden shadow-lg">
            <img src={team1} alt="Person" className="w-full h-full object-cover" />
          </div>
          <div className="w-48 h-70 rounded-full overflow-hidden shadow-lg">
            <img src={team2} alt="Post-it wall" className="w-full h-full object-cover" />
          </div>
        
        
        </div>

        <div className="md:w-1/2 space-y-6">
          <div>
            <h2 className="text-lg font-bold mb-1">Email Marketing & Automation</h2>
            <p className="text-sm text-gray-600">
              Nurture leads and build long-term relationships through personalized email campaigns.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold mb-1">Combined Digital Marketing and Website Designing Services</h2>
            <p className="text-sm text-gray-600">
              We build visually stunning, user-friendly websites optimized for search engines and conversions.
              This ensures your online presence is powerful, cohesive, and effective.
            </p>
          </div>
        </div>
      </div>

      <div className="text-sm text-gray-700 space-y-4 max-w-4xl mx-auto">
        <h3 className="font-bold text-base">Why Partner With Us?</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Proven success as one of the best companies in Dehradun offering digital marketing services across industries</li>
          <li>A skilled team of SEO experts, content creators, social media strategists, and PPC professionals</li>
          <li>Data-driven, customized marketing solutions aligned with your business goals</li>
          <li>Transparent reporting and continuous optimization for the best results</li>
          <li>Dedicated support throughout your digital growth journey</li>
        </ul>
        <p>
          <strong>Grow your business</strong> with one of the <strong>best digital marketing companies in Dehradun and India</strong>.
          Contact us today to explore our full range of <strong>digital marketing services in India</strong>.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between  h-[200px]items-start gap-8 mt-12">
 
        <div className="bg-black text-white p-6 rounded-lg md:w-1/2 space-y-6">
          <h3 className="text-lg font-bold">Contact Info</h3>
          <div>
            <p className="font-semibold">Our Location</p>
            <p className="text-sm">
              73/11, Rajpur Road, Ravindrapuri, Near Raj Plaza, Bikaner Chowk, Dehradun, Uttarakhand
            </p>
          </div>
          <div>
            <p className="font-semibold">Phone Number</p>
            <p className="text-sm">+91-7017326888</p>
          </div>
          <div>
            <p className="font-semibold">Email Address</p>
            <p className="text-sm">info@saarchitechdesign.com</p>
          </div>
        </div>

        <form className="w-full md:w-1/2 space-y-4">
     <p className="text-lg font-bold">Get In Touch</p>
          <p className="text-sm text-gray-600">*All fields are mandatory. Kindly fill the correct data</p>
          <input type="text" placeholder="Your Name" className="w-full p-2 border rounded" required />
          <input type="email" placeholder="Email" className="w-full p-2 border rounded" required />
          <input type="text" placeholder="Phone Number" className="w-full p-2 border rounded" required />
          <select className="w-full p-2 border rounded" required>
            <option value="">Select Service</option>
            <option value="seo">SEO</option>
            <option value="web">Web Design</option>
            <option value="ppc">PPC</option>
          </select>
          <button type="submit" className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700">
            submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default Marketing;
