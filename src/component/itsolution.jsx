import React from "react";
import it1 from "../assets/it1.svg";
import it2 from "../assets/it2.svg";
import it3 from "../assets/it3.svg";
import it4 from "../assets/it4.svg";
import it5 from "../assets/it5.svg";
import it6 from "../assets/it6.svg";
import it7 from "../assets/it7.svg";


const services = [
  {
    title: "Web Development",
    icon: it1,
    desc: "At SARC TECHNOLOGY, our expert web development team creates modern, responsive, and user-friendly websites designed to engage visitors and convert them into customers. Our latest and unique mobile-friendly web designs ensure a seamless experience across all devices, helping your business grow online.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    icon: it2,
    desc: "Search engine PPC Ads are one of the most effective digital marketing strategies to instantly drive targeted traffic, generate quality leads, and boost sales. Our expert PPC campaign management ensures your ads reach the right audience at the right time for maximum ROI.",
  },
  {
    title: "Web Hosting",
    icon: it3,
    desc: "We offer a complete range of web hosting services, including Shared Hosting, VPS Hosting, and Dedicated Servers—ensuring reliable performance and 24/7 support for your website.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    icon: it4,
    desc: "With years of experience in online marketing, we deliver powerful SEO and digital strategies that help businesses expand their visibility and connect with a global audience.",
  },
  {
    title: "Digital Marketing",
    icon: it5,
    desc: "We craft targeted digital marketing strategies that increase your online visibility, drive quality traffic, and maximize ROI.",
  },
  {
    title: "Social Media Marketing",
    icon: it6,
    desc: "We offer expert Social Media Marketing services to optimize your pages, engage your target audience, drive traffic, generate leads, and boost brand awareness.",
  },
  {
    title: "Lead Generation",
    icon: it7,
    desc: "Looking to boost sales or expand your reach? Our Lead Generation services deliver high-quality leads to help you grow faster and smarter.",
  },
  {
    title: "Business Branding",
    icon: it1, // 
    desc: "We specialize in creating unique brand identities that capture your vision, build emotional connections, and set you apart from the competition.",
  },
];

const ItSolutions = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-3xl font-bold mb-12">
          Our Exclusive <span className="text-purple-500">IT Solution</span> Services
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-purple-50 rounded-lg p-6 text-center shadow hover:shadow-lg transition-shadow duration-300"
            >
              <img
                src={service.icon}
                alt={service.title}
                className="w-16 h-16 mx-auto mb-4"
              />
              <h3 className="font-bold text-lg mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ItSolutions;
