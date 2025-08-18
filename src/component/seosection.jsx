import React from 'react';

import img2 from "../assets/img2.webp"; 

import team3 from "../assets/card5.webp"; 
import team4 from "../assets/card6.webp"; 

function SeoSection() {
  return (
    <div>


<section className="bg-gray-50 py-16 px-4">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between space-y-12 md:space-y-0 max-w-6xl mx-auto">

          <div className="relative flex space-x-4 md:w-1/2 justify-center">
            <div className="w-44 h-72 rounded-full overflow-hidden shadow-lg">
              <img src={team3} alt="Team Member 1" className="w-full h-full object-cover " />
            </div>
            <div className="w-44 h-72 rounded-full overflow-hidden shadow-lg">
              <img src={team4} alt="Team Member 2" className="w-full h-full object-cover" />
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
      </section>


      <section className="bg-[#0C4444] text-white text-center py-10 px-4">
        <h2 className="text-3xl font-bold mb-4">Contact Us Today</h2>
        <p className="max-w-3xl mx-auto mb-2">
          Looking for reliable digital marketing and SEO services in Dehradun or Haridwar? Trust SARC TECHNOLOGY to deliver growth-driven strategies tailored to your business goals.
        </p>
        <p className="max-w-2xl mx-auto mb-6">
          Contact us today for professional website development, SEO, and digital marketing services in Uttarakhand.
        </p>
        <button className="bg-lime-400 text-black font-semibold py-2 px-6 rounded hover:bg-lime-500 transition inline-flex items-center">
          Call Now <span className="ml-2">📞</span>
        </button>


        
      </section>


      <section className="bg-white text-center py-12 px-4">
        <h2 className="text-3xl font-bold mb-8">
          Grow Your Business with the Top <span className="text-[#0C4444]">SEO</span> Company in Uttarakhand
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-center max-w-5xl mx-auto">

          <div className="w-full md:w-1/2 p-4">
            <img
              src={img2}
              alt="SEO Illustration"
              className="mx-auto max-w-sm"
            />
          </div>

          <div className="w-full md:w-1/2 text-left p-4">
            <p className="mb-4">
              At SARC TECHNOLOGY, we believe that no business can succeed today without a solid digital presence. With our expert SEO services in Dehradun, Haridwar, and across Uttarakhand, we ensure your business stands out in search engine results and reaches the customers that matter most.
            </p>
            <p>
              Whether you need help with SEO, Google Ads, social media campaigns, or website design, our experienced team is here to grow your business online.
            </p>
          </div>
        </div>
      
      </section>


    </div>
  );
}

export default SeoSection;
