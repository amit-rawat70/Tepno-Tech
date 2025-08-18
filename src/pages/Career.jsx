import React from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaComments } from 'react-icons/fa';
import career1 from '../assets/career1.webp';
import career2 from '../assets/career2.webp';
import career3 from '../assets/career3.webp';
// import career4 from '../assets/career4.webp';
// import career4 from '../assets/career4.webp'
const jobPositions = [
  {
    title: 'Digital Marketing Executive',
    image: career1,
  },
  {
    title: 'SEO Executive',
    image: career2,
  },

  {
    title: 'Sales Executive',
    image: career3,
  },
  // {
  //   title: 'Sales Executive',
  //   image: career4,
  // },
];

const contactInfo = [
  {
    icon: <FaMapMarkerAlt className="text-white" size={40} />,
    text: <span>'75/11, Raipur Road,<br /> Ravindrapuri, Dehradun,<br /> Uttarakhand',</span>
  },
  {
    icon: <FaEnvelope className="text-white" size={40} />,
    text: 'hr@sarctechnology.com',
  },
  {
    icon: <FaPhone className="text-white" size={40} />,
    text: '+91 7037234808',
  },
  {
    icon: <FaComments className="text-white" size={40} />,
    text: 'Live Chat',
  },
];

const Career = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-4xl font-bold mt-10">We are hiring!</h2>
      <p className="text-4xl font-semibold mt-2">On the following positions:</p>

      <div className="w-full max-w-2xl mt-8">
        {jobPositions.map((job, index) => (
          <div key={index} className="flex items-center p-4 border-b">
            <img src={job.image} alt={job.title} className="w-50 h-26 object-cover rounded mr-4" />
            <h3 className="text-[30px] font-semibold">{job.title}</h3>
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="w-full bg-gradient-to-r from-blue-700 to-blue-500 text-white mt-10 py-10">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 px-4">
          {contactInfo.map((info, index) => (
            <div key={index} className="flex items-center  space-x-4">
              <div className="bg-blue-900   text-blue-400   h-18 w-18 py-3 px-3 rounded-full">
                {info.icon}
              </div>
              <p className="text-[100px] md:text-[19px]">{info.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
