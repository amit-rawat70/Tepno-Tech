import React from "react";

const ContactSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10 ">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
 
        <div >
          <h2 className="text-xl font-bold  h-[70px] ">Get in Touch with SARC Technology</h2>
          <p className="text-sm text-gray-500 mt-1">Contact Us</p>

          <div className="mt-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="bg-purple-600 text-white p-3 rounded-full">📞</span>
              <div>
                <p className="text-sm font-medium">Phone Number</p>
                <p className="font-bold">+91-8889169539</p>
              </div>
            </div>
            

            <div className="flex items-center gap-3 mt-9">
              <span className="bg-purple-600 text-white p-3 rounded-full">✉️</span>
              <div>
                <p className="text-sm font-medium">Email Address</p>
                <p className="font-bold">info@sarctechnology.com</p>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-9">
              <span className="bg-purple-600 text-white p-3 rounded-full">📍</span>
              <div>
                <p className="font-bold">
                  75/11, Rajpur Road, Ravindrapuri, Dehradun, Uttarakhand
                </p>
              </div>
            </div>
          </div>
        </div>


        <div className="bg-white p-6 shadow rounded-xl">
          <h3 className="text-lg font-bold">Get In Touch</h3>
          <p className="text-xs text-gray-500 mb-4">
            *All fields are mandatory. Kindly fill the correct data
          </p>

          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-lg" />
            <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg" />
            <input type="text" placeholder="Phone Number" className="w-full p-3 border rounded-lg" />
            <select className="w-full p-3 border rounded-lg">
              <option>Select Service</option>
              <option>Digital Marketing</option>
              <option>SEO</option>
              <option>Website Designing</option>
            </select>
            <button className="bg-purple-600 text-white px-6 py-2 rounded-full">
              Submit
            </button>
          </form>
        </div>
      </div>


      <div className="mt-10 w-full h-auto">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4102.768840463971!2d78.05055739628285!3d30.336551427202252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390928dd82494539%3A0x560bf2bedb5ee33a!2sSARC%20TECHNOLOGY-%7C%7C%20Best%20digital%20marketing%20company%20in%20Uttarakhand%20%7C%7C%20Best%20digital%20marketing%20company%20in%20Dehradun%20%7C%7C!5e0!3m2!1sen!2sin!4v1755236306817!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="SARC Technology Location"
        ></iframe>
      </div>
    </section>
  );
};

export default ContactSection;
