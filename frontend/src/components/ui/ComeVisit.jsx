import React from 'react'
import styles from './ComeVisit.module.css'
import images from '../../assets/visit.png'
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

export default function ComeVisit() {
    let img = '../../assests/'
  return (
    <div className={styles.comeVisitContainer}>
      <div className={styles.imageContainer}>
        <img src={images} alt="Visit Us" className={styles.visitImage} />
      </div>
      <div className={styles.textContainer}>
        <h2 className={styles.visitTitle}>Come and visit Us</h2>
        <div className={styles.info}>
            <span className={styles.icon}><PhoneOutlinedIcon /></span>
            <p>+91 9999999999</p>
        </div>
        <div className={styles.info}>
            <span className={styles.icon}><EmailOutlinedIcon /></span>
            <p>info@restaurant.com</p>
        </div>
        <div className={styles.info}>
            <span className={styles.icon}><LocationOnOutlinedIcon /></span>
            <p>837 W. Marshall Lane Marshalltown, IA 50158, Los Angeles</p>
        </div>
        
      </div>
    </div>
  )
}
