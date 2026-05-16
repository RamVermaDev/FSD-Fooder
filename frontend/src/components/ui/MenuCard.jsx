import React from 'react'
import styles from './MenuCard.module.css'
import img  from '../../data/images/burger.png'

export default function MenuCard({
    image='',
    price='',
    name='',
    desc=''
}) {
  return (
    <div className={styles.menuContainer}>
        <img src={image || img} alt="menu image" />
        <p className={styles.price}>{price || '$ 0.0'}</p>
        <h4 className={styles.name}>{name || 'Menu name'}</h4>
        <p className={styles.desc}>{desc || 'menu description'}</p>
    </div>
  )
}
