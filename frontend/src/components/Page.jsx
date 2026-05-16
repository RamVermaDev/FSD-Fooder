import React from "react";
import styles from "./Page.module.css";
import jBlogs from "../data/blogs.json";
import Article from "./ui/Article";
import { Link } from "react-router-dom";

export default function Page() {
  let pages = jBlogs;
  return (
    <div className={styles.container}>
      {pages.map((page) => (
        <Article
          image={page.image}
          date={page.date}
          subTitle={page.title}
          key={page.id}
          to={`/pages/${page.id}`}
        />
      ))}
    </div>
  );
}
