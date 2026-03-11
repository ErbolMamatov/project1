import { useState } from "react";
import styles from "./Header.module.css";
import Lg from "../../assets/logo.svg";
import Fc from "../../assets/facebook.svg";
import Tw from "../../assets/twitter.svg";
import In from "../../assets/instagram.svg";

const menu = [
  { title: "Home", path: "#home" },
  { title: "Categories", path: "#categories" },
  { title: "Recipes", path: "#recipes" },
  { title: "Why us", path: "#why-us" },
  { title: "Contact", path: "#contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.wrap}>
      <div className={[styles.header, "container"].join(" ")}>
        <a className={styles.logo} href="#home" aria-label="Foodyland home">
          <img src={Lg} alt="Foodyland logo" />
        </a>

        <nav className={`${styles.menu} ${isOpen ? styles.open : ""}`}>
          {menu.map((item) => (
            <a key={item.title} href={item.path} onClick={() => setIsOpen(false)}>
              {item.title}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <div className={styles.icons}>
            {[Fc, Tw, In].map((icon) => (
              <a key={icon} href="#contact" aria-label="social link">
                <img src={icon} alt="" />
              </a>
            ))}
          </div>

          <button
            className={styles.burger}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Open menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
