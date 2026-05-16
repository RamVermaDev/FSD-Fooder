import React from 'react'
import ContactNab from "../components/navbar/ContactNav";
import MenuBar from "../components/navbar/MenuBar";
import Booking from '../components/Booking';
import Footer from '../components/Footer/Footer';

export default function BookTable() {
  return (
    <div>
      <header>
        <ContactNab />
        <MenuBar />
      </header>
      <main>
        <Booking />
        <Footer/>
      </main>
    </div>
  )
}
