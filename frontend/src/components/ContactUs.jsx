import React from "react";
import styles from "./ContactUs.module.css";
import Contact from "./ui/Contact";

export default function ContactUs() {
  return (
    <div className={styles.contactUs}>
      <div className={styles.container}>
        <h1 className={styles.heading}>Contact Us</h1>
        <p className={styles.desc}>
          We consider all the drivers of change gives you the components you
          need to change to create a truly happens.
        </p>
      </div>
      <div className={styles.contact}>
        <Contact />
      </div>
      <div className={styles.contactDetail}>
        <div className={styles.box1}>
          <h3 className={styles.head}>Call Us:</h3>
          <p>+1-234-567-8900</p>
        </div>
        <div className={styles.box2}>
          <h3 className={styles.head}>Hours:</h3>
          <p>Mon-Fri: 11am - 8pm </p>
          <p>Sat, Sun: 9am - 10pm</p>
        </div>
        <div className={styles.box3}>
          <h3 className={styles.head}>Our Location:</h3>
          <p>123 Bridge Street Nowhere Land, LA 12345 United States</p>
        </div>
      </div>
    </div>
  );
}
