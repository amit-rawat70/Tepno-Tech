import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./component/navbar";
import Footer from "./component/footer";

const App = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default App;
