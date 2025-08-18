import React from "react";
import service1 from "../assets/service1.webp";
import service2 from "../assets/service2.webp";
import service3 from "../assets/service3.webp";
import service4 from "../assets/service4.webp";


const services = [
  {
    id: "01",
    title: "Digital Marketing",
    description:
      "Grow your business, brand or website with Digital Marketing, that gives you an extraordinary result.",
    bgColor: "bg-yellow-200",
image: service1,  },
  {
    id: "02",
    title: "Search Engine Optimization",
    description:
      "If you appear first in search engines then you grow & success first!",
    bgColor: "bg-purple-200",
image: service2,  },
  {
    id: "03",
    title: "Web Development",
    description:
      "Our unique and Responsive Web Design enable your website to attract more customers.",
    bgColor: "bg-green-200",
image: service3,
  },
  {
    id: "04",
    title: "Social Media Marketing",
    description:
      "Social Media Marketing is one of the best platform to target your desired audience & with desired results.",
    bgColor: "bg-yellow-200",
image: service4, },
];

function Servicescomp() {
  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold text-center mb-8">
        Best <span className="text-blue-600">Digital Marketing</span> Company in{" "}
        <span className="text-blue-600">Dehradun</span> -{" "} <br />
        <span className="text-green-700">SARC Technology</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className={`${service.bgColor} rounded-lg p-6 shadow-lg text-center`}
          >
            <div className="text-lg font-bold mb-2">{service.id}</div>
            <img
              src={service.image}
              alt={service.title}
              className="w-50 h-40 mx-auto mb-4 rounded-t-full object-cover"
            />
            <h3 className="font-bold text-lg mb-2">{service.title}</h3>
            <p className="text-sm text-gray-700">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Servicescomp;