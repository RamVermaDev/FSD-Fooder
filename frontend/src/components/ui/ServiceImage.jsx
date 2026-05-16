import React from 'react'
import styles from './ServiceImage.module.css'
import Birthday from '../../assets/services/Birthdays.png'

export default function ServiceImage({image, title='', description=''}) {
  return (
    <div className={styles.serviceImageContainer}>
      <img src={image || Birthday} alt={title || 'Service'} className={styles.serviceImage}/>
      <h2 className={styles.serviceTitle}>{title|| 'Your title'}</h2>
      <p className={styles.serviceDescription}>{description|| 'Your description'}</p>
    </div>
  )
}
