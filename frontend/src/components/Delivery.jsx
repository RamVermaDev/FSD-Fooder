import React from "react";
import styles from "./Delivery.module.css";
import ImageCol from "./ui/ImageCol";

import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import EmojiSymbolsOutlinedIcon from '@mui/icons-material/EmojiSymbolsOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

export default function Delivery() {
  return (
    <div className={styles.deliveryContainer}>
      <div className={styles.imageContainer}>
        <ImageCol />
      </div>
      <div className={styles.infoContainer}>
        <h2 className={styles.title}>Fastest Food Delivery in City</h2>
        <p className={styles.description}>
          
          Our visual designer lets you quickly and of drag a down your way to
          customapps for both keep desktop.
        </p>
        <div className={styles.lists}>
          <div className={styles.list}>
            <div className={styles.iconBg}>
              <AccessTimeOutlinedIcon className={styles.icon} />
            </div>
            <p className={styles.listDescription}>Delivery within 30 minutes</p>
          </div>
          <div className={styles.list}>
            <div className={styles.iconBg}>
              <EmojiSymbolsOutlinedIcon className={styles.icon} />
            </div>
            <p className={styles.listDescription}>Best Offer & Prices</p>
          </div>
          <div className={styles.list}>
            <div className={styles.iconBg}>
              <ShoppingCartOutlinedIcon className={styles.icon} />
            </div>
            <p className={styles.listDescription}>Online Services Available</p>
          </div>
        </div>
      </div>
    </div>
  );
}
