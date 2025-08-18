import { FaUser } from 'react-icons/fa';
import { BsCalendar } from 'react-icons/bs';
import cards from "../assets/card1.jpg";
import React from 'react'
const blogs = [
  {
    title: 'Digital Marketing Company in Dehradun – SARC Technology',
    date: '11 August 2025',
    author: 'Admin',
    desc: 'In today’s competitive market, businesses in Dehradun are rapidly shifting towards...',
    image: cards
  },
  {
    title: 'Google Ads vs Instagram Ads - What Works Better for Dehradun',
    date: '6 August 2025',
    author: 'Admin',
    desc: 'If you’re a business owner in Dehradun, you’ve likely asked yourself...',
    image: cards
  },
  {
    title: 'Why SARC Technology is the Best Digital Marketing Company',
    date: '4 August 2025',
    author: 'Admin',
    desc: 'If you’re searching for the best digital marketing company in Dehradun...',
    image: cards
  },
];

 function BlogSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Our Blogs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-[316px] object-cover transition-transform duration-500 transform hover:scale-105"
              />
              <div className="p-5">
                <div className="flex items-center text-sm text-gray-500 space-x-4 mb-2">
                  <div className="flex items-center gap-1">
                    <FaUser /> <span>{blog.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BsCalendar /> <span>{blog.date}</span>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">{blog.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{blog.desc}</p>
                <a href="#" className="text-blue-600 font-medium inline-flex items-center group">
                  Read More
                  <svg
                    className="ml-1 transition-transform duration-300 transform group-hover:translate-x-1"
                    fill="currentColor"
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                  >
                    <path d="M12.293 4.293a1 1 0 011.414 0L18 8.586a1 1 0 010 1.414l-4.293 4.293a1 1 0 01-1.414-1.414L15.586 10H4a1 1 0 110-2h11.586l-3.293-3.293a1 1 0 010-1.414z" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default BlogSection;

