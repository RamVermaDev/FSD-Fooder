import React from "react";
import styles from "./Services.module.css";
import ServiceImage from "./ui/ServiceImage";

import Birthdays from '../assets/services/Birthdays.png'
import Caterings from '../assets/services/Caterings.png'
import Events from '../assets/services/Events.png'
import Weddings from '../assets/services/Weddings.png'


export default function Services() {
  return (
    <div className={styles.servicesContainer}>
      <div className={styles.heading}>
        <h1 className={styles.title}>
          We also offer unique services for your events
        </h1>
      </div>
      <div className={styles.servicesGrid}>
        <ServiceImage image={Caterings} title="Caterings" description="In the new era of technology we look in the future with certainty for life." />
        <ServiceImage image={Birthdays} title="Birthdays" description="In the new era of technology we look in the future with certainty for life." />
        <ServiceImage image={Events} title="Events" description="In the new era of technology we look in the future with certainty for life." />
        <ServiceImage image={Weddings} title="Weddings" description="In the new era of technology we look in the future with certainty for life." />
      </div>
    </div>
  );
}
