import React from "react";
import styles from "./Information.module.css";
import img from '../assets/info.png'

export default function Information() {
  return (
    <div className={styles.informContainer}>
      <div className={styles.detailContainer}>
        <h2 className={styles.title}>
          A little information for our valuable guest
        </h2>
        <p className={styles.desc}>
          At place, we believe that dining is not just about food, but also
          about the overall experience. Our staff, renowned for their warmth and
          dedication, strives to make every visit an unforgettable event.
        </p>
        <div className={styles.infoGrid}>
            <div className={styles.rec}>
                <h1>3</h1>
                <p>Location</p>
            </div>
            <div className={styles.rec}>
                <h1>1995</h1>
                <p>Founded</p>
            </div>
            <div className={styles.rec}>
                <h1>65+</h1>
                <p>Staff Members</p>
            </div>
            <div className={styles.rec}>
                <h1>100%</h1>
                <p>Satisfied Customers</p>
            </div>
        </div>
      </div>
      <div className={styles.imageConatainer}>
        <img src={img} alt="info image" />
      </div>
    </div>
  );
}
