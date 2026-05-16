import React from "react";
import styles from "./Footer.module.css";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";

// replace these with your own images
// import img1 from "../../assets/footer/1.jpg";
// import img2 from "../../assets/footer/2.jpg";
// import img3 from "../../assets/footer/3.jpg";
// import img4 from "../../assets/footer/4.jpg";

import img1 from '../../assets/Footer/One.png'
import img2 from '../../assets/Footer/Two.png'
import img3 from '../../assets/Footer/Three.png'
import img4 from '../../assets/Footer/Four.png'

export default function Footer() {
  const pages = [
    "Home",
    "About",
    "Menu",
    "Pricing",
    "Blog",
    "Contact",
    "Delivery",
  ];
  const utilityPages = [
    "Start Here",
    "Styleguide",
    "Password Protected",
    "404 Not Found",
    "Licenses",
    "Changelog",
    "View More",
  ];

  const instagramImages = [
    "src/assets/Footer/One.png",
    "src/assets/Footer/Two.png",
    "src/assets/Footer/Three.png",
    "src/assets/Footer/Four.png",
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logoRow}>
            <Link to="/">
              <img
                src={logo}
                width="100px"
                alt="Logo"
                className={styles.logo}
              />
            </Link>
          </div>

          <p className={styles.description}>
            In the new era of technology we look a in the future with certainty
            and pride to for our company and.
          </p>

          <div className={styles.socials}>
            <a href="#" className={styles.social}>
              t
            </a>
            <a href="#" className={styles.social}>
              f
            </a>
            <a href="#" className={styles.social}>
              ◎
            </a>
            <a href="#" className={styles.social}>
              ⌂
            </a>
          </div>
        </div>

        <div className={styles.linksColumn}>
          <h3 className={styles.heading}>Pages</h3>
          <ul className={styles.linkList}>
            {pages.map((item) => (
              <li key={item}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.linksColumn}>
          <h3 className={styles.heading}>Utility Pages</h3>
          <ul className={styles.linkList}>
            {utilityPages.map((item) => (
              <li key={item}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.instagram}>
          <h3 className={styles.heading}>Follow Us On Instagram</h3>

          <div className={styles.imageGrid}>
            {instagramImages.map((src, index) => (
              <div key={index} className={styles.imageWrap}>
                <img src={src} alt={`Instagram ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        Copyright © 2023 Hashtag Developer. All Rights Reserved
      </div>
    </footer>
  );
}
