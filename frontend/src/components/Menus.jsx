import React from 'react'
import styles from './Menus.module.css'
import Menu from './ui/Menu'
import breakfast from '../assets/icons/breakfast.png'
import dessert from '../assets/icons/dessert.png'
import dishes from '../assets/icons/dishes.png'
import drink from '../assets/icons/drink.png'

export default function Menus() {
  return (
    <div className={styles.menusContainer}>
      <h1 className={styles.menusTitle}>Browse Our Menu</h1>
      <div className={styles.menusGrid}>
        <Menu image={breakfast} title="Breakfast" description="In the new era of technology we look in the future with certainty and pride for our life." />
        <Menu image={dishes} title="Main Dishes" description="In the new era of technology we look in the future with certainty and pride for our life." />
        <Menu image={drink} title="Drinks" description="In the new era of technology we look in the future with certainty and pride for our life." />
        <Menu image={dessert} title="Desserts" description="In the new era of technology we look in the future with certainty and pride for our life." />
      </div>
    </div>
  )
}
