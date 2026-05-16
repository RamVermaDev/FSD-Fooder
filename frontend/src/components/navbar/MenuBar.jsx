import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./MenuBar.module.css";
import CustomButton from "../buttons/CustomButton";
import logo from "../../assets/logo.png";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function MenuBar() {
  const location = useLocation();
  let navigate = useNavigate()

  let [activeMenu, setActiveMenu] = useState("");
  useEffect(() => {
    if (location.pathname === "/") setActiveMenu("home");
    else if (location.pathname.startsWith("/about")) setActiveMenu("about");
    else if (location.pathname.startsWith("/menu")) setActiveMenu("menu");
    else if (location.pathname.startsWith("/pages")) setActiveMenu("pages");
    else if (location.pathname.startsWith("/contact")) setActiveMenu("contact");
    else setActiveMenu('home')
  }, [location.pathname]);
  return (
    <div className={styles.menuBar}>
      <Link to="/">
        <img src={logo} width="100px" alt="Logo" className={styles.logo} />
      </Link>
      <ul className={styles.menus}>
        <li
          className={`${styles.menu} ${activeMenu === "home" ? styles.activeMenu : ""}`}
        >
          <Link to="/">Home</Link>
        </li>
        <li
          className={`${styles.menu} ${activeMenu === "about" ? styles.activeMenu : ""}`}
        >
          <Link to="/about">About</Link>
        </li>
        <li
          className={`${styles.menu} ${activeMenu === "menu" ? styles.activeMenu : ""}`}
        >
          <Link to="/menu">Menu</Link>
        </li>
        <li
          className={`${styles.menu} ${activeMenu === "pages" ? styles.activeMenu : ""}`}
        >
          <Link to="/pages">Pages</Link>
        </li>
        <li
          className={`${styles.menu} ${activeMenu === "contact" ? styles.activeMenu : ""}`}
        >
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
      <CustomButton btnTxt="Book A Table" handleClick={()=>navigate('/booking')}/>
    </div>
  );
}
