import React from 'react'
import ContactNab from "../components/navbar/ContactNav";
import MenuBar from "../components/navbar/MenuBar";
import Blogs from '../components/Blogs';
import Page from '../components/Page';
import Footer from '../components/Footer/Footer';

export default function Pages() {
  return (
    <div>
      <header>
        <ContactNab />
        <MenuBar />
      </header>
      <main>
        <Blogs />
        <Page />
        <Footer />
      </main>
    </div>
  )
}
