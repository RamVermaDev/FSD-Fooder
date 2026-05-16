import React from 'react'
import styles from './ContactNav.module.css'
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import XIcon from '@mui/icons-material/X';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import { Link } from 'react-router-dom';


export default function ContactNab() {
  return (
    <div className={styles.contactNav}>
      <ul className={styles.contact}>
        <li className={styles.item}> <LocalPhoneOutlinedIcon/> <span>(+91) 7905615826</span></li>
        <li className={styles.item}> <EmailOutlinedIcon/> <span>admin@fooder.com</span></li>
      </ul>
      <ul className={styles.social}>
        <li><Link to='https://www.facebook.com/'> <FacebookIcon/> </Link></li>
        <li><Link to='https://www.instagram.com/'> <InstagramIcon/> </Link></li>
        <li><Link to='https://www.instagram.com/'> <XIcon/> </Link></li>
      </ul>
    </div>
  )
}
    