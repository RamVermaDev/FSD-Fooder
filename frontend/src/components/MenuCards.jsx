import React from "react";
import styles from "./MenuCards.module.css";
import MenuCard from "./ui/MenuCard";
import jDishes from "../data/dishes.json";
import CustomButton from "./buttons/CustomButton";
import { useState } from "react";

export default function MenuCards() {
  let [dishes, setDishes] = useState(jDishes);
  const [activeCategory, setActiveCategory] = useState("all");
  let setDish = (category) => {
    setActiveCategory(category)
    const filterDishes = jDishes.filter((item) => item.category === category);
    console.log("happening");
    setDishes(filterDishes);
  };

  let allDish = () => {
    setActiveCategory('all')
    setDishes(jDishes);
  };
  return (
    <div className={styles.menuConatainer}>
      <h1 className={styles.title}>Our Menu</h1>
      <p className={styles.desc}>
        We consider all the drivers of change gives you the components you need
        to change to create a truly happens.
      </p>
      <div className={styles.btnContainer}>
        <CustomButton
          btnTxt="All"
          handleClick={() => allDish()}
          style={activeCategory === "all" ? styles.btn : ""}
        />
        <CustomButton
          btnTxt="Breakfast"
          handleClick={() => setDish("breakfast")}
          style={activeCategory === "breakfast" ? styles.btn : ""}
        />
        <CustomButton
          btnTxt="Main Dishes"
          handleClick={() => setDish("main")}
          style={activeCategory === "main" ? styles.btn : ""}
        />
        <CustomButton 
        btnTxt="Drinks" 
        handleClick={() => setDish("drinks")} 
        style={activeCategory === "drinks" ? styles.btn : ""}
        />
        <CustomButton
          btnTxt="Desserts"
          handleClick={() => setDish("desserts")}
          style={activeCategory === "desserts" ? styles.btn : ""}
        />
      </div>
      <div className={styles.dishItems}>
        {dishes.map((dish) => (
          <MenuCard
            key={dish.id}
            price={`$ ${dish.price}`}
            name={dish.name}
            desc={dish.description}
            image={dish.image}
          />
        ))}
      </div>
    </div>
  );
}
