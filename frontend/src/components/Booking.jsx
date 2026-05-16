import React from "react";
import styles from "./Booking.module.css";
import BookingForm from "./BookingForm";
import img from '../assets/Map.png'

export default function Booking() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.bookingContainer}>
        <h1 className={styles.title}>Book A Table</h1>
      <p className={styles.desc}>
        We consider all the drivers of change gives you the components you need
        to change to create a truly happens.
      </p>
      </div>
      <div className={styles.formWrapper}>
        <BookingForm />
      </div>
      <div className={styles.map}>
        <img src={img} alt="map" />
      </div>
    </div>
  );
}
