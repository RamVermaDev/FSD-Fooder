import React from "react";
import styles from "./Customer.module.css";
import CustomerOne from "../../assets/C1.png";

export default function Customer({
  title = "",
  description = "",
  image = "",
  name = "",
  location = "",
}) {
  return (
    <div className={styles.customerContainer}>
      <h2 className={styles.title}>
        {title ? `"${title}"` : `"Customer Testimonial"`}
      </h2>
      <p className={styles.description}>
        {description ||
          "Our customers are at the heart of everything we do. We take immense pride in providing exceptional service and unforgettable dining experiences. Here's what some of our valued customers have to say about their time with us."}
      </p>
      <hr className={styles.divider} />
      <div className={styles.customerInfo}>
        <div className={styles.customerImage}>
          <img src={image || CustomerOne} alt="Customer" />
        </div>
        <div className={styles.customerDetails}>
          <h4 className={styles.name}>{name || "Customer name"}</h4>
          <p className={styles.location}>{location || "Customer location"}</p>
        </div>
      </div>
    </div>
  );
}
