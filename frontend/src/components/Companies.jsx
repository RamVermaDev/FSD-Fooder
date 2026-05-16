import React from "react";
import styles from "./Companies.module.css";
import img from '../assets/company.png'

export default function Companies() {
  return (
    <div className={styles.companiesContainer}>
      <div className={styles.detail}>
        <h1 className={styles.title}>You can order through apps</h1>
        <p className={styles.desc}>
          Lorem ipsum dolor sit amet consectetur adipiscing elit enim bibendum
          sed et aliquet aliquet risus tempor semper.
        </p>
      </div>
      <div className={styles.image}>
        <img src={img} alt="companies Logo" className={styles.img}/>
      </div>
    </div>
  );
}
