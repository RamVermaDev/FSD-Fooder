import React from 'react'
import styles from './CustomButton.module.css'

export default function CustomButton({btnTxt='', style='', handleClick=()=>{}}) {
  return (
    <div>
      <button className={`${styles.btn} ${style}`} onClick={handleClick}>{btnTxt || 'Submit'}</button>
    </div>
  )
}
