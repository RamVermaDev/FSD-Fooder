import React from "react";
import styles from "./About.module.css";
import ComeVisit from "./ui/ComeVisit";
import CustomButton from "./buttons/CustomButton";

export default function About() {
  return (
    <div className={styles.aboutContainer}>
      <div className={styles.imageContainer}>
        <ComeVisit />
      </div>
      <div className={styles.info}>
        <h1 className={styles.infoTitle}>
          We provide healthy food for your family.
        </h1>
        <p className={styles.subTitle}>
          Our story began with a vision to create a unique dining experience
          that merges fine dining, exceptional service, and a vibrant ambiance.
          Rooted in city's rich culinary culture, we aim to honor our local
          roots while infusing a global palate.
        </p>
        <p className={styles.description}>
          At place, we believe that dining is not just about food, but also
          about the overall experience. Our staff, renowned for their warmth and
          dedication, strives to make every visit an unforgettable event.
        </p>
        <CustomButton btnTxt="More About Us" style={styles.infoBtn} />
      </div>
    </div>
  );
}
