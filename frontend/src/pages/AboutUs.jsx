import React from "react";
import ContactNab from "../components/navbar/ContactNav";
import MenuBar from "../components/navbar/MenuBar";
import About from "../components/About";
import Customers from "../components/Customers";
import Play from "../components/Play";
import Information from "../components/Information";
import Footer from "../components/Footer/Footer";

export default function AboutUs() {
  return (
    <div>
      <header>
        <ContactNab />
        <MenuBar />
      </header>
      <main>
        <About />
        <Play />
        <Information />
        <Customers />
        <Footer/>
      </main>
    </div>
  );
}
