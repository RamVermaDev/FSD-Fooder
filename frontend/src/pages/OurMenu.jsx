import React from "react";
import ContactNab from "../components/navbar/ContactNav";
import MenuBar from "../components/navbar/MenuBar";
import MenuCards from "../components/MenuCards";
import Companies from "../components/Companies";
import Footer from "../components/Footer/Footer";

export default function OurMenu() {
  return (
    <div>
      <header>
        <ContactNab />
        <MenuBar />
      </header>
      <main>
        
        <MenuCards />
        <Companies />
        <Footer/>
      </main>
    </div>
  );
}
