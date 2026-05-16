import React from "react";
import ContactNab from "../components/navbar/ContactNav";
import MenuBar from "../components/navbar/MenuBar";
import HeroContainer from "../components/HeroContainer";
import Menus from "../components/Menus";
import About from "../components/About";
import Service from "../components/Services";
import Delivery from "../components/Delivery";
import Customers from "../components/Customers";
import Articles from "../components/Articles";
import Footer from "../components/Footer/Footer";

export default function Home() {
  return (
    <div>
      <header>
        <ContactNab />
        <MenuBar />
        <HeroContainer />
        <Menus />
        <About />
        <Service />
        <Delivery />
        <Customers />
        <Articles />
        <Footer/>
      </header>
    </div>
  );
}
