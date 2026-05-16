import React from "react";
import styles from "./Articles.module.css";
import Article from "./ui/Article";
import CustomButton from "./buttons/CustomButton";

import Ar1 from "../assets/Article/Article1.png";
import Ar2 from "../assets/Article/Article2.png";
import Ar3 from "../assets/Article/Article3.png";
import Ar4 from "../assets/Article/Article4.png";
import Ar5 from "../assets/Article/Article5.png";

export default function Articles() {
  return (
    <div className={styles.articlesContainer}>
      <div className={styles.headingContainer}>
        <h1 className={styles.heading}>Our Blog & Articles</h1>
        <CustomButton style={styles.button} btnTxt="Read All Articles" />
      </div>
      <div className={styles.articleBox}>
        <div className={styles.largeArticle}>
          <Article
            image={Ar1}
            subTitle="The secret tips & tricks to prepare a perfect burger & pizza for our customers"
            isDes={true}
          />
        </div>
        <div className={styles.smallArticle}>
          <Article
            image={Ar2}
            subTitle="How to prepare the perfect french fries in an air fryer"
          />
          <Article
            image={Ar3}
            subTitle="How to prepare delicious chicken tenders"
          />
          <Article
            image={Ar4}
            subTitle="7 delicious cheesecake recipes you can prepare"
          />
          <Article
            image={Ar5}
            subTitle="5 great pizza restaurants you should visit this city"
          />
        </div>
      </div>
    </div>
  );
}
