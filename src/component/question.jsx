import React, { useState } from "react";
import asks1 from "../assets/asks1.webp"

const faqs = [
  {
    question: "How can we help your business?",
    answer: (
      <div>
        <p className="mb-2">
          We have so many of options that help your business to grow up such as
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>Digital Marketing Solutions & SEO</li>
          <li>Website Designing For Global Reach</li>
          <li>Lead Generation</li>
        </ul>
        <p className="mt-2">
          All these services definitely help you to increase your sales.
        </p>
      </div>
    ),
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "The time required depends on the complexity and features of your website. On average, it can take 2–6 weeks.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-3xl font-bold mb-12">
          Frequently Asks Questions
        </h2>

        <div className="grid md:grid-cols-2   gap-8 items-center">

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`border rounded-lg overflow-hidden shadow-sm ${
                  activeIndex === index ? "bg-purple-600 text-white" : "bg-white"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-4 py-3 font-semibold flex justify-between items-center focus:outline-none"
                >
                  {faq.question}
                  <span>
                    {activeIndex === index ? (
                      <span className="text-xl">×</span>
                    ) : (
                      <span className="text-xl">+</span>
                    )}
                  </span>
                </button>
                {activeIndex === index && (
                  <div className="px-4 pb-4 text-sm">
                    {typeof faq.answer === "string" ? (
                      <p>{faq.answer}</p>
                    ) : (
                      faq.answer
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div>
            <img
              src={asks1}
              alt="FAQ illustration"
              className="rounded-lg   md:text-center shadow-md w-[380px] mx-20"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
