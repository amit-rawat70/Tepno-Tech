import React from "react";
import { FaCheckCircle } from "react-icons/fa";
const AdsManagement = () => {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Page Header */}
      <section className="max-w-5xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-blue-700 mb-4">
          Ads Management Services to Grow Your Business Online
        </h1>
        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
          At <span className="font-semibold text-lime-600">SARC Technology</span>, 
          we help you generate more leads, traffic, and conversions through expertly 
          managed ad campaigns across platforms like{" "}
          <span className="font-semibold">Google, Meta (Facebook & Instagram)</span>, 
          and <span className="font-semibold">YouTube</span>. Whether you’re running 
          an eCommerce store or a service-based business, our customized strategies 
          are built to deliver measurable ROI.
        </p>
      </section>

      {/* Services */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold mb-6">
          Our Ads Management Services Include:
        </h2>

        {/* Google Ads */}
        <div className="mb-8">
          <h3 className="text-lg font-bold">1. Google Ads Management</h3>
          <p className="text-sm text-gray-600 mb-3">
            Run laser-targeted Search, Display, Shopping, and YouTube ads.
          </p>
          <div className="flex flex-col gap-2 text-sm">
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Keyword Research</p>
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Ad Copywriting</p>
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Bidding Strategy</p>
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Conversion Tracking</p>
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Landing Page Optimization</p>
          </div>
        </div>

        {/* Meta Ads */}
        <div className="mb-8">
          <h3 className="text-lg font-bold">2. Meta Ads Management (Facebook & Instagram)</h3>
          <p className="text-sm text-gray-600 mb-3">
            Reach the right audience with creative and conversion-focused social ads.
          </p>
          <div className="flex flex-col gap-2 text-sm">
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Audience Targeting</p>
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> A/B Testing</p>
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Retargeting Campaigns</p>
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Lookalike Audiences</p>
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Ad Creatives Design</p>
          </div>
        </div>

        {/* YouTube Ads */}
        <div className="mb-8">
          <h3 className="text-lg font-bold">3. YouTube Ads Management</h3>
          <p className="text-sm text-gray-600 mb-3">
            Engage your audience with video ads that convert.
          </p>
          <div className="flex flex-col gap-2 text-sm">
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Skippable & Non-skippable Ads</p>
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Placement Strategy</p>
            <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Performance Tracking</p>
          </div>
        </div>

        {/* Remarketing */}
        <div className="mb-8">
          <h3 className="text-lg font-bold">4. Remarketing & Retargeting</h3>
          <p className="text-sm text-gray-600">
            Bring back lost customers through smart remarketing funnels across platforms.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold mb-6">Why Choose SARC Technology for Ads Management?</h2>
        <div className="flex flex-col gap-2 text-sm">
          <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Certified Google & Meta Ads Experts</p>
          <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Proven Track Record of ROI-Focused Campaigns</p>
          <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Custom Strategy for Every Business</p>
          <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Transparent Reporting & Weekly Insights</p>
          <p className="flex items-center gap-2"><FaCheckCircle className="text-lime-600" /> Industry-Specific Campaign Experience</p>
        </div>
      </section>

      {/* How We Manage */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold mb-6">How We Manage Your Ad Campaigns</h2>
        <ol className="list-decimal ml-6 text-sm space-y-2">
          <li>Free Audit & Strategy Call</li>
          <li>Campaign Setup & Creative Design</li>
          <li>Performance Optimization</li>
          <li>Weekly Reporting & ROI Tracking</li>
        </ol>
      </section>

      {/* Call to Action */}
      <section className="max-w-5xl mx-auto px-4 py-12 text-center">
        <h2 className="text-xl font-semibold mb-4">Ready to Scale with Paid Ads?</h2>
        <p className="text-sm text-gray-600 mb-6">Let’s build your growth engine with the right Ads Management strategy. Whether you're targeting local leads or global customers, our expert team will drive the performance you need.
Contact SARC Technology today for a free ads consultation!


        </p>
       
      </section>
    </div>
  );
};

export default AdsManagement;
