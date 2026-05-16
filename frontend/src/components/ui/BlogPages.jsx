import React from "react";
import { useParams } from "react-router-dom";
import styles from "./BlogPages.module.css";
import jBlogs from "../../data/blogs.json";
import img from "../../assets/Article/Article1.png";
import MenuBar from "../navbar/MenuBar";
import ArticleMore from "./ArticleMore";

export default function BlogPages() {
  const { id } = useParams();

  const blog = jBlogs.find((item) => item.id === Number(id));

  if (!blog) {
    return <h2>Blog not found</h2>;
  }

  return (
    <>
    <MenuBar/>
      <div className={styles.page}>
        <div className={styles.container}>
          <h1 className={styles.title}>{blog.title}</h1>
          <p className={styles.date}>{blog.date}</p>

          <img
            className={styles.heroImage}
            src={blog.images || img}
            alt={blog.title}
          />

          <section className={styles.section}>
            <h2 className={styles.heading}>
              {blog.secondTitle ? blog.secondTitle : "Blog content"}
            </h2>

            <p className={styles.text}>{blog.intro}</p>

            <ol className={styles.list}>
              {blog.points?.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ol>
          </section>

          {blog.secondImage && (
            <img
              className={styles.secondaryImage}
              src={blog.secondImage}
              alt={blog.title}
            />
          )}

          {blog.secondText && (
            <section className={styles.section}>
              <h2 className={styles.heading}>{blog.secondTitle}</h2>
              <p className={styles.text}>{blog.secondText}</p>
            </section>
          )}

          {blog.secondPoints && (
            <ol className={styles.list}>
              {blog.secondPoints?.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ol>
          )}
        </div>
      </div>
      <ArticleMore/>
    </>
  );
}
