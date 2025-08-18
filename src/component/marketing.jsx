import React from "react";
import img1 from "../assets/card1.jpg";
import img2 from "../assets/card1.jpg";
import img3 from "../assets/card1.jpg";
import img4 from "../assets/card1.jpg";



function DigitalMarketingSection() {
  return (
    <div className="bg-gray-50">

      <section className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Best <span className="text-green-800">SEO & Digital Marketing Company</span> in Dehradun, Haridwar, Uttarakhand -{" "}
          <span className="text-green-800">SARC TECHNOLOGY</span>
        </h1>
        <p className="mt-4 text-gray-600 max-w-4xl mx-auto">
          SARC TECHNOLOGY is recognized as the best digital marketing company in Dehradun, Uttarakhand, with over{" "}
          <strong>14 years of industry experience</strong>. We have helped hundreds of businesses grow by boosting
          their online presence, increasing leads, and maximizing conversions through powerful SEO and digital
          marketing strategies.
        </p>
      </section>


      <section className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
        {/* Images */}
        <div className="grid grid-cols-2 gap-4">
          <img src={img1} alt="team" className="rounded-lg object-cover w-[300px]" />
          <img src={img2} alt="meeting" className="rounded-lg   w-[300px] object-cover " />
          <img src={img3} alt="discussion" className="rounded-lg object-cover w-[320px] mx-35 col-span-2" />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Why Your Business Needs <span className="text-green-800">SEO & Digital Marketing</span>
          </h2>
          <p className="mt-4 text-gray-600">
            In today's digital-first world, traditional marketing no longer delivers the desired results. Most users
            ignore generic ads and engage only with content that aligns with their interests.
          </p>
          <p className="mt-2 text-gray-600">
            That’s why businesses are turning to SEO services and digital marketing companies in Uttarakhand for growth.
          </p>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li>✔ Build fast, secure, and user-friendly websites</li>
            <li>✔ Achieve top rankings on search engines</li>
            <li>✔ Attract targeted, qualified traffic to your site</li>
            <li>✔ Improve conversion rates and generate high-quality leads</li>
          </ul>
        </div>
      </section>


      <section className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
        {/* Text */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Get Instant Results with Targeted{" "}
            <span className="text-green-800">Online Marketing</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Unlike outdated advertising methods, digital marketing and SEO services help you connect with potential
            customers who are actively searching for your products or services. With the right strategy and minimal
            investment, your business can experience:
          </p>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li>✔ Increased brand visibility</li>
            <li>✔ Improved online credibility</li>
            <li>✔ Faster growth with measurable results</li>
          </ul>
        </div>

        {/* Image */}
        <div>
          <img src={img4} alt="online marketing" className="rounded-lg object-cover w-[450px] h-auto" />
        </div>
      </section>

    </div>
    
  );
}

export default DigitalMarketingSection;
