import React from "react";
import {
  FaCheckCircle,
  FaBullhorn,
  FaFacebook,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

const SocialMarketing = () => {
  return (
    <div className="bg-gray-50 text-gray-800">

      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-700 mb-4">
          Social Media Marketing (SMM)
        </h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-8">
          Social media isn’t just a buzzword—it’s the heartbeat of modern brand growth.
          From local startups to established enterprises, a strategic presence on
          platforms like Facebook, Instagram, LinkedIn, and X (Twitter) is essential
          for visibility, engagement, and sales.
        </p>

        <h3 className="text-xl font-semibold mb-2">What Is Social Media Marketing?</h3>
        <ul className="list-disc pl-6 space-y-2 text-sm">
          <li>Creating platform-specific strategies</li>
          <li>Crafting attention-grabbing content (posts, reels, stories, videos)</li>
          <li>Running targeted paid ad campaigns</li>
          <li>Monitoring engagement and analyzing performance</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 mb-2">
          Why Dehradun Businesses Need It
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          Digital consumption in Dehradun and across Uttarakhand is soaring. Many
          businesses struggle to manage consistent posting and community interaction
          without expert support.
        </p>


        <h3 className="text-xl font-semibold mb-4">
          Our Social Media Marketing Services
        </h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-blue-600 mt-1" />
            <span>
              <strong>Personalized Campaigns:</strong> Every plan is custom-built—not
              one-size-fits-all.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-blue-600 mt-1" />
            <span>
              <strong>Platform Expertise:</strong> We master Facebook, Instagram,
              LinkedIn, X, YouTube, and Pinterest.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-blue-600 mt-1" />
            <span>
              <strong>Proven Track Record:</strong> Local businesses in Dehradun have
              benefited from our targeted social strategies.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-blue-600 mt-1" />
            <span>
              <strong>Real Results, No Gimmicks:</strong> Genuine follower growth,
              meaningful engagement, and improved conversion.
            </span>
          </li>
        </ul>

        <p className="mt-6 text-sm text-gray-700">
          Ready to elevate your brand and capture your audience’s attention? As a
          dedicated Social Media Marketing Company in Dehradun & Uttarakhand, SAIC
          Technology is ready to turn your vision into a powerful digital presence.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-purple-700 mb-6">FAQs</h2>
        <div className="space-y-4">
          <details className="bg-purple-600 text-white p-4 rounded-lg">
            <summary className="cursor-pointer font-semibold">
              Which platforms should I focus on?
            </summary>
            <p className="mt-2 text-sm">
              We’ll recommend the best platforms based on your industry, goals, and
              audiences.
            </p>
          </details>
          <details className="border rounded-lg p-4">
            <summary className="cursor-pointer font-semibold">
              Can you manage ads too?
            </summary>
            <p className="mt-2 text-sm">
              Yes, we manage and optimize paid advertising campaigns for maximum ROI.
            </p>
          </details>
          <details className="border rounded-lg p-4">
            <summary className="cursor-pointer font-semibold">
              How often do you report results?
            </summary>
            <p className="mt-2 text-sm">
              We provide detailed reports either weekly or monthly depending on your
              package.
            </p>
          </details>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left - Contact Info */}
        <div className="bg-black text-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
          <ul className="space-y-6 text-sm">
            <li className="flex items-start gap-3">
              <FaBullhorn className="text-purple-400 text-xl mt-1" />
              <div>
                <p className="font-semibold">Our Location</p>
                <p>
                  93/1, Rajpur Road, Hathibarkala, Near HP Petrol Pump, Dehradun
                  Cantt, Dehradun, Uttarakhand
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <FaFacebook className="text-purple-400 text-xl mt-1" />
              <div>
                <p className="font-semibold">Phone Number</p>
                <p>+91-9762736465</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <FaInstagram className="text-purple-400 text-xl mt-1" />
              <div>
                <p className="font-semibold">Email Address</p>
                <p>info@saictechnology.com</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Get In Touch</h3>
          <p className="text-sm text-gray-600 mb-4">
            *All fields are mandatory. Kindly fill the correct data
          </p>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-lg p-2"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-lg p-2"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full border rounded-lg p-2"
            />
            <select className="w-full border rounded-lg p-2">
              <option>Select Service</option>
              <option>Social Media Marketing</option>
              <option>SEO</option>
              <option>Ads Management</option>
              <option>Web Development</option>
            </select>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
              Submit
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default SocialMarketing;
