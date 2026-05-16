import React from 'react'
import styles from './HeroContainer.module.css'
import CustomButton from './buttons/CustomButton'
import { useNavigate } from 'react-router-dom'

export default function HeroContainer() {
  const navigate = useNavigate()
  return (
    <div className={styles.heroContainer}>
        <h1 className={styles.heroTitle}>Best food for your taste</h1>
        <p className={styles.heroDescription}>Discover delectable cuisine and unforgettable moments in our welcoming, culinary haven.</p>
        <div className={styles.heroBtns}>
            <CustomButton btnTxt='Book A Table' style={styles.heroBtn} 
            handleClick={()=>navigate('/booking')}/>
            <CustomButton btnTxt='Explore Menu' handleClick={()=>navigate('/menu')}/>
        </div>
    </div>
  )
}
