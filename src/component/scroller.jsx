import React from 'react';

const TestimonialScroller = () => {
  const testimonials = [
    {
      quote: "We’ve tried many agencies, but SARC stands out as the top social media marketing company in Dehradun. Our engagement and customer response improved within weeks.",
      author: "Manoj Mishra",
      rating: "★★★★★"
    },
    {
      quote: "Looking for digital marketing services in Dehradun? Go with SARC Technology. Their marketing strategies are modern, effective, and ROI-focused. Great team!",
      author: "Rahul Bansal",
      rating: "★★★★★"
    },
    {
      quote: "SARC Technology is undoubtedly the best marketing company in Dehradun. From SEO to social media and Google Ads — everything was handled with perfection.",
      author: "Rajesh Maurya",
      rating: "★★★★★"
    }
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Testimonials</h2>
        
        <div className="relative overflow-hidden">
          <div className="flex space-x-8 animate-scroll">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4">
                <div className="bg-white p-8 rounded-lg shadow-md h-full">
                  <p className="text-gray-600 italic mb-6">"{testimonial.quote}"</p>
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-800">{testimonial.author}</span>
                    <span className="text-yellow-400 text-lg">{testimonial.rating}</span>
                  </div>
                </div>
              </div>
            ))}
            {/* Duplicate for infinite scroll effect */}
            {testimonials.map((testimonial, index) => (
              <div key={`dup-${index}`} className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4">
                <div className="bg-white p-8 rounded-lg shadow-md h-full">
                  <p className="text-gray-600 italic mb-6">"{testimonial.quote}"</p>
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-800">{testimonial.author}</span>
                    <span className="text-yellow-400 text-lg">{testimonial.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

     
      
    </div>
  );
};

export default TestimonialScroller;