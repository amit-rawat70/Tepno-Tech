import React from "react";
import team1 from "../assets/card1.jpg"; 
import team2 from "../assets/card1.jpg"; 


const Aboutsection = () => {
  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-center text-3xl md:text-3xl font-bold leading-tight">
          Delivering Excellence in{" "}
          <span className="text-blue-600">Digital Marketing</span> &{" "} <br />
          <span className="text-purple-600">Website Development</span>  for Over{" "}
          <span className="text-pink-600">14 Years</span>
        </h2>

        <div className="bg-purple-100 mt-6 p-4 md:p-6 rounded-lg h-50 w-[1200px] mx-auto text-center text-gray-800">
          <p>
            As a leading Digital Marketing Company in Dehradun, SARC Technology
            has been delivering trusted digital solutions for over 14 years. Our
            expertise spans SEO services, social media marketing, and website
            development for clients across Dehradun, Haridwar, and the entire
            Uttarakhand region.
          </p>
          <p className="mt-4">
            We pride ourselves on being more than just a service provider —
            we’re your strategic partner in success. Whether you need a{" "}
            <span className="font-semibold">Website Development Company in Dehradun</span>{" "}
            or expert SEO Services in Uttarakhand, our team works closely with
            you to ensure tangible results and long-term growth.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-8 items-center">

          <div className="flex flex-col md:flex-row gap-4">
            <img
              src={team1}
              alt="Team working"
              className="w-full md:w-1/2 rounded-lg shadow-lg"
            />
            <img
              src={team2}
              alt="Team discussion"
              className="w-full md:w-1/2 rounded-lg shadow-lg"
            />
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4">
              Your Success is Our Achievement
            </h3>
            <p className="text-gray-700 mb-4">
              At SARC Technology, a trusted digital marketing agency in Dehradun, we
              believe that true partnership goes beyond contracts. We work as an
              extension of your team—raising red flags when necessary, offering
              expert guidance, and maintaining a transparent, collaborative process
              to deliver meaningful results.
            </p>
            <p className="text-gray-700">
              Our strength lies in our talented people. Each member of our team—
              whether they specialize in SEO, social media marketing, or website
              development—takes full ownership of their work. This culture of
              responsibility and innovation sets us apart as a leading digital
              marketing company in Uttarakhand.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutsection;
