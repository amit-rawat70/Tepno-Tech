import React from "react";
import { createBrowserRouter } from "react-router-dom";
import  App  from "../App";
import Home from "../pages/home.jsx";
import About from "../pages/about.jsx";
import  Services  from "../pages/service.jsx";
import Contact from "../pages/contactUs.jsx";
import DigitalMarketing from "../pages/digitalMarketing.jsx";
import Career from "../pages/Career.jsx"
import SeoSection from "../pages/Seocompany.jsx";
import WebDeveloper  from  "../pages/WebDeveloper.jsx"
import Hosting from "../pages/Hosting.jsx"
import  AdsManagement from  "../pages/AdsManagement.jsx"
import  Socialmarketing  from "../pages/Socialmarketing.jsx"


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
     { path: "/about", element: <About /> },
     { path: "/services", element: <Services /> },
     { path: "/contact", element: <Contact /> },
     { path: "/Marketing", element: <DigitalMarketing /> },
     { path: "/Career", element: <Career /> },
     { path: "/SeoSection", element: <SeoSection /> },
     { path: "/WebDeveloper", element: <WebDeveloper /> },
     { path: "/Hosting", element: <Hosting /> },
     { path: "/AdsManagement", element: <AdsManagement /> },   
     { path: "/Socialmarketing", element: <Socialmarketing /> },   
     
     
     

  
    ],
  },
]);

export default router;
