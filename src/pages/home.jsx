import HeroSection from "../component/herosection";
import Servicescomp from "../component/servicecomponent";
import ClientsSection from "../component/clintsection";
import DigitalMarketingSection from "../component/marketing";
import SeoSection from "../component/seosection";
import TestimonialScroller from "../component/scroller";
import BlogSection from "../component/blogsection";
import ContactSection from "../component/contact-info";
import React from 'react'

const Home = () => {
  return (
    <>
      <HeroSection />
      <Servicescomp />
      <ClientsSection />
      <DigitalMarketingSection />
      <SeoSection />
      <TestimonialScroller />
      <BlogSection />
      <ContactSection />
    </>
  );
};

export default Home;
