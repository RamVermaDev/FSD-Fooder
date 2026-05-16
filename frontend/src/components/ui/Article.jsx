import React from "react";
import styles from "./Article.module.css";
import img from "../../assets/Article/Article1.png";
import { Link } from "react-router-dom";

export default function Article({
  image = "",
  date = "",
  subTitle = "",
  description = "",
  isDes = "",
  style = "",
  to = "",
}) {
  return (
    <Link to={to} className={styles.link}>
      <div className={styles.articleContainer}>
        <img src={image || img} alt="Article" className={styles.articleImage} />

        <div className={styles.articleDescription}>
          <p className={styles.date}>{date || "January 1, 2026"}</p>

          <h4 className={`${styles.subTitle} ${style}`}>
            {subTitle ||
              "The future of food: Exploring the latest trends and innovations in the culinary world"}
          </h4>

          {isDes && (
            <p className={styles.description}>
              {description ||
                "Lorem ipsum dolor sit amet consectetur adipiscing elit."}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
