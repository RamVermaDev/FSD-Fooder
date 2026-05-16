import React from "react";
import Contact from "../components/ui/Contact";
import ContactNab from "../components/navbar/ContactNav";
import MenuBar from "../components/navbar/MenuBar";
import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer/Footer";

export default function Contacts() {
  return (
    <div>
      <header>
        <ContactNab />
        <MenuBar />
      </header>
      <main>
        <ContactUs />
        <Footer/>
      </main>
    </div>
  );
}
