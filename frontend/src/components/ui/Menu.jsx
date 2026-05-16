import React from 'react'
import styles from './Menu.module.css'
import breakfast from '../../assets/icons/breakfast.png'
import { Link } from 'react-router-dom'

export default function Menu({image='', title='', description=''}) {
  return (
    <div className={styles.menuContainer}>
      <div className={styles.iconContainer}>
        <img src={image || breakfast} alt="Food Icon" className={styles.icon} />
      </div>
      <h1 className={styles.menuTitle}>{title || 'Menu Title'}</h1>
      <p className={styles.menuDescription}>{description || 'In the new era of technology we look in the future with certainty and pride for our life.'}</p>
      <p className={styles.explore}><Link to="/menu">Explore Menu</Link></p>
    </div>
  )
}
