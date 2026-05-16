import React from "react";
import styles from "./Customers.module.css";
import Customer from "./ui/Customer";
import CustomerOne from "../assets/C1.png";
import CustomerTwo from "../assets/C2.png";
import CustomerThree from "../assets/C3.png";

export default function Customers() {
  return (
    <div className={styles.customersContainer}>
      <h1 className={styles.title}>What Our Customers Say</h1>
      <div className={styles.customerList}>
        <Customer
          title="The best restaurant"
          description="Last night, we dined at place and were simply blown away. From the moment we stepped in, we were enveloped in an inviting atmosphere and greeted with warm smiles."
          image={CustomerOne}
          name='Sophire Robson'
          location="Los Angeles, CA"
        />
        <Customer
          title="Simply delicious"
          description="Place exceeded my expectations on all fronts. The ambiance was cozy and relaxed, making it a perfect venue for our anniversary dinner. Each dish was prepared and beautifully presented."
          image={CustomerTwo}
          name='Matt Cannon'
          location="San Diego, CA"
        />
        <Customer
          title="One of a kind restaurant"
          description="The culinary experience at place is first to none. The atmosphere is vibrant, the food - nothing short of extraordinary. The food was the highlight of our evening. Highly recommended."
          image={CustomerThree}
          name='Andy Smith'
          location="San Francisco, CA"
        />
      </div>
    </div>
  );
}
