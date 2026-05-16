import React from 'react'
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
import styles from './Play.module.css'

import MenuBookIcon from '@mui/icons-material/MenuBook';
import ListAltIcon from '@mui/icons-material/ListAlt';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';

export default function Play() {
  return (
    <div className={styles.playConatiner}>
        <div className={styles.videoContainer}>
            <PlayCircleFilledWhiteIcon sx={{ fontSize: 100 }}/>
            <h1 className={styles.title}>Feel the authentic & original taste from us</h1>
        </div>
        <div className={styles.services}>
            <div className={styles.service}>
                <MenuBookIcon sx={{ fontSize: 40 }}/>
                <div className={styles.serTwo}>
                    <h4>Multi Cuisine</h4>
                    <p>In the new era of technology we look in the future with certainty life.</p>
                </div>
            </div>
            <div className={styles.service}>
                <ListAltIcon sx={{ fontSize: 40 }}/>
                <div className={styles.serTwo}>
                    <h4>Easy To Order</h4>
                    <p>In the new era of technology we look in the future with certainty life.</p>
                </div>
            </div>
            <div className={styles.service}>
                <DeliveryDiningIcon sx={{ fontSize: 40 }}/>
                <div className={styles.serTwo}>
                    <h4>Fast Delivery</h4>
                    <p>In the new era of technology we look in the future with certainty life.</p>
                </div>
            </div>
        </div>
      
    </div>
  )
}
