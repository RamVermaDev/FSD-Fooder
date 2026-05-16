import React from "react";
import styles from "./ArticleMore.module.css";
import jBlogs from "../../data/blogs.json";
import Blogs from "../Blogs";
import Article from "./Article";

export default function ArticleMore() {
  const randomBlogs = [...jBlogs].sort(() => Math.random() - 0.5).slice(0, 4);
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Read More Articles</h2>
      <p className={styles.desc}>
        We consider all the drivers of change gives you the components you need
        to change to create a truly happens.
      </p>
      <div className={styles.moreArticle}>
        {randomBlogs.map((blog) => (
          <Article
            key={blog.id}
            image={blog.images}
            date={blog.date}
            subTitle={blog.title}
            to={`/pages/${blog.id}`}
          />
        ))}
      </div>
    </div>
  );
}
