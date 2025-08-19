import React from "react";

// Import assets (check your paths & extensions)
import clint1 from "../assets/client1.webp";
import clint2 from "../assets/client2.webp";
import clint3 from "../assets/client3.webp";
import clint4 from "../assets/client4.webp";
import img1 from "../assets/img1.webp";
import img2 from "../assets/img2.webp";

const ClientsSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 text-center">
      {/* Heading */}
      <h2 className="text-lg font-semibold text-gray-800">
        We’ve Worked With Over{" "}
        <span className="text-green-800 font-bold">2000+ Clients</span>
      </h2>

      {/* Clients Logos */}
      <div className="flex flex-wrap justify-center items-center gap-6 mt-6">
        {[clint1, clint2, clint3, clint4].map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt={`Client ${index + 1}`}
            className="h-12 md:h-16 object-contain"
          />
        ))}
      </div>

      {/* Experience Text */}
      <h3 className="mt-8 text-lg md:text-xl font-semibold text-gray-800">
        Over <span className="text-green-800 font-bold">14 years</span> of
        experience in{" "}
        <span className="text-green-800 font-bold">Website Development</span> &{" "}
        <span className="text-green-800 font-bold">Digital Marketing</span> |{" "}
        <span className="text-green-800 font-bold">Social Media Marketing</span>{" "}
        & <span className="text-green-800 font-bold">SEO</span>
      </h3>

      {/* Content Boxes */}
      <div className="mt-10 space-y-8">

        {/* Box 1 */}
        <div className="bg-purple-600 max-w-[1250px] rounded-lg p-6 text-left flex flex-col md:flex-row items-center gap-6 mx-auto">
          {/* Text */}
          <div className="flex-1 text-white space-y-4">
            <h4 className="text-xl font-bold">
              What Do Clients Look for in a Good Digital Marketing Company?
            </h4>
            <p className="text-sm opacity-90">
              When searching for a reliable and result-driven digital marketing
              company, most businesses ask important questions such as:
            </p>

            <div className="flex flex-col gap-2 max-w-[500px] w-full">
              {[
                "Which is the best digital marketing company?",
                "Who offers the best digital marketing services?",
                "Which agency provides top SEO and social media marketing services?",
                "Who is the best digital marketing agency for long-term growth?",
              ].map((item, idx) => (
                <span
                  key={idx}
                  className="bg-white text-purple-600 px-3 py-1 rounded text-xs font-medium"
                >
                  {item}
                </span>
              ))}
            </div>

            <p className="text-sm opacity-90">
              The answer is clear: SARC Technology.
            </p>
          </div>

          {/* Image */}
          <div className="flex-shrink-0 w-full md:w-[400px]">
            <img
              src={img2}
              alt="Digital Marketing"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>

        {/* Box 2 */}
        <div className="bg-purple-600 max-w-[1250px] rounded-lg p-6 text-left flex flex-col md:flex-row items-center gap-6 mx-auto">
          {/* Text */}
          <div className="flex-1 text-white space-y-4">
            <h4 className="text-xl font-bold">
              Why SARC Technology Is The Best Choice for Digital Marketing and
              Web Development
            </h4>
            <p className="text-sm opacity-90">
              Businesses want proven marketing with experienced companies that
              deliver results. SARC Technology stands out with its extensive
              experience in:
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                "Digital marketing services",
                "Professional website designing",
                "Search Engine Optimisation (SEO)",
                "Social media marketing services",
                "Bulk SMS and Web Hosting solutions",
              ].map((item, idx) => (
                <span
                  key={idx}
                  className="bg-white text-purple-600 px-3 py-1 rounded text-xs font-medium"
                >
                  {item}
                </span>
              ))}
            </div>

            <p className="text-sm opacity-90">
              Our team understands the digital landscape and crafts strategies
              tailored to your business needs.
            </p>
          </div>

          {/* Image */}
          <div className="flex-shrink-0 w-full md:w-[400px]">
            <img
              src={img1}
              alt="Web Development"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
