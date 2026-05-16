import React from "react";
import styles from "./ImageCol.module.css";
import One from "../../assets/One.png";
import Two from "../../assets/Two.png";
import Three from "../../assets/Three.png";

export default function ImageCol() {
  return (
    <div className={styles.imageCol}>
      <div className={styles.imageContainerOne}>
        <img src={One} alt="One" />
      </div>
      <div className={styles.imageContainerTwo}>
        <img src={Two} alt="Two" />
        <img src={Three} alt="Three" />
      </div>
    </div>
  );
}
