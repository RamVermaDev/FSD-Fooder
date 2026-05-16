import React from "react";
import styles from './Blogs.module.css'
import blgs from '../data/blogs.json'

export default function Blogs() {
  return (
    <div className={styles.blogContainer}>
      <h1 className={styles.title}>Our Blog & Articles</h1>
      <p className={styles.desc}>
        We consider all the drivers of change gives you the components you need
        to change to create a truly happens.
      </p>
      <div className={styles.blogCard}>

      </div>
    </div>
  );
}
