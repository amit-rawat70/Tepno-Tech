import React from "react";
import { FaUsersViewfinder } from "react-icons/fa6";
import { CiLink } from "react-icons/ci";
import { FaCheck } from "react-icons/fa"; 
import team1 from "../assets/service4.webp";
import team2 from "../assets/image.png"; 

const ExpertiseSection = () => {
  const qaPoints = [
    "Internal Reviews and Regular Audits",
    "Clearly Defined Task Criteria (Entry & Exit)",
    "Custom Methodologies Based on Client Needs",
    "Standardized Guidelines Across Projects",
    "Helpdesk & Post-Deployment Support Planning",
    "Continuous Communication & Feedback Loops",
    "Timely Status Reports for Full Transparency",
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        
  
        <h2 className="text-3xl md:text-4xl font-bold text-center text-purple-600 mb-12">
          Our Expertise
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Card 1 */}
          <div className="flex gap-4 items-start p-5 border rounded-lg shadow-sm hover:shadow-md transition">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
              <FaUsersViewfinder className="text-blue-600 text-4xl w-[300px] mt-3" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Website Development</h3>
              <p className="text-gray-600 text-sm">
                As a best Website Development Company in Dehradun, we craft stunning,
                responsive, and SEO-friendly websites designed to your business needs.
                Whether you’re a growing startup or a well-established enterprise,
                SARC Technology delivers secure, scalable, and performance-optimized
                platforms that help you stand out online.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex gap-4 items-start p-5 border rounded-lg shadow-sm hover:shadow-md transition">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
              <CiLink className="text-blue-600 text-4xl w-[300px] mt-3" />
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-1">Digital Marketing Services</h3>
              <p className="text-gray-600 text-sm">
                SARC Technology is a results-focused digital marketing agency in
                Dehradun, offering SEO, Google Ads, and content marketing. Our
                data-driven strategies attract the right audience, increase your brand’s
                visibility, and convert traffic into qualified leads.
              </p>
            </div>
          </div>
        </div>

        <div className="md:flex md:items-start md:justify-between gap-10">
          

          <div className="md:w-2/3">
            <h3 className="text-2xl font-bold mb-4">
              Technology-Driven, Business-Focused
            </h3>
            <p className="text-gray-700 mb-8 leading-relaxed">
              At SARC Technology, a trusted digital marketing company in Dehradun, 
              we leverage the latest frameworks, tools, and rapid prototyping 
              methodologies to deliver scalable and cost-effective digital solutions. 
              Our focus is to empower businesses through simplified technology that 
              is easy to use, future-ready, and aligned with your goals. Whether you 
              need custom website development in Uttarakhand or full-service digital 
              marketing, we provide solutions built for growth.
            </p>

            <h3 className="text-2xl font-bold mb-3">
              Our Quality Assurance Approach
            </h3>
            <p className="text-gray-700 mb-6">
              As a top website development and digital marketing company in Uttarakhand, 
              we ensure quality through proven QA practices:
            </p>

            <ul className="space-y-3">
              {qaPoints.map((point, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="w-6 h-6 flex items-center justify-center bg-blue-600 text-white rounded-full">
                    <FaCheck className="text-sm" />
                  </span>
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:w-1/3 flex flex-col gap-4 mt-10 md:mt-0">
            <img
              src={team1}
              alt="Team discussion"
              className="w-[200px] rounded-lg shadow-md mt-50"
            />
            <img
              src={team2}
              alt="Meeting"
              className="w-[200px] rounded-lg shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
