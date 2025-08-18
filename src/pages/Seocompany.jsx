import React from "react";

function SeoSection() {
  return (
    <div className="px-6 md:px-20 py-12 bg-gray-50">
 
      <div className="text-center space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold text-purple-600">
          SEO (Search Engine Optimisation)
        </h2>
        <p className="text-gray-700 leading-relaxed max-w-4xl mx-auto">
          Looking to boost your website’s visibility and grow your business
          online? As the best SEO company in Dehradun, we provide expert SEO
          services in Dehradun that help your website rank higher, attract
          targeted traffic, and increase conversions.
        </p>
        <p className="text-gray-700 leading-relaxed max-w-4xl mx-auto">
          Did you know that over 70% of clicks go to websites on the first page
          of organic search results? Our SEO company in Dehradun specializes in
          optimizing your site for high-value keywords to ensure you capture
          maximum relevant traffic and drive sales.
        </p>
        <p className="text-gray-700 leading-relaxed max-w-4xl mx-auto">
          With the digital landscape evolving and AI-powered search tools like
          ChatGPT and Gemini changing how users find information, our SEO
          services in Dehradun adapt your content to appear in AI-generated
          results—keeping your business ahead of the competition.
        </p>
        <p className="text-gray-700 leading-relaxed max-w-4xl mx-auto">
          With 15+ years of experience, we are proud to be recognized as one of
          the best SEO companies in Dehradun. Our customized SEO strategies
          include comprehensive keyword research, competitor analysis, on-page
          and technical SEO, content creation, link building, SEO audits, and
          ongoing performance tracking tailored to your business needs.
        </p>

        <h3 className="text-xl md:text-2xl font-bold text-black mt-6">
          Why Choose Us as Your SEO Company in Dehradun?
        </h3>
        <p className="text-gray-700 leading-relaxed max-w-4xl mx-auto">
          Our team SEO experts delivers proven, results-driven SEO services in
          Dehradun. We have helped thousands of businesses improve their online
          presence and enjoy high client satisfaction, reflected in positive
          reviews and a strong client retention rate. Partner with the best SEO
          company in Dehradun to maximize your website’s potential and achieve
          sustainable business growth.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start gap-8 mt-12">

        <div className="bg-black text-white p-6 rounded-lg md:w-1/2 space-y-6">
          <h3 className="text-lg font-bold">Contact Info</h3>
          <div>
            <p className="font-semibold">Our Location</p>
            <p className="text-sm">
              73/11, Rajpur Road, Ravindrapuri, Near Raj Plaza, Bikaner Chowk,
              Dehradun, Uttarakhand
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
          <p className="text-sm text-gray-600">
            *All fields are mandatory. Kindly fill the correct data
          </p>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="w-full p-2 border rounded"
            required
          />
          <select className="w-full p-2 border rounded" required>
            <option value="">Select Service</option>
            <option value="seo">SEO</option>
            <option value="web">Web Design</option>
            <option value="ppc">PPC</option>
          </select>
          <button
            type="submit"
            className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default SeoSection;
