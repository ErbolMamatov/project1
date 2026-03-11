import { useEffect, useState } from "react";
import styles from "./Categories.module.css";
import { apiCategories } from "../../service/categoriesApi";
import breakfast from "../../assets/breakfast.svg";
import vegan from "../../assets/vegan.svg";
import meat from "../../assets/meat.svg";
import dessert from "../../assets/dessert.svg";
import lunch from "../../assets/lunch.svg";
import chocolate from "../../assets/chocolate.svg";

const fallbackIcons = [breakfast, vegan, meat, dessert, lunch, chocolate];

const Categories = ({ setCategory, category }) => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    apiCategories
      .getCategories()
      .then((data) => {
        setCategories(data || []);
        if (data?.length) {
          setCategory(data[0].strCategory);
        }
      })
      .catch(() => setCategories([]));
  }, [setCategory]);

  return (
    <div id="categories" className="section fadeUp">
      <div className="sectionHead">
        <div>
          <h2 className="sectionTitle">Browse recipe categories</h2>
          <p className="sectionText">
            Pick a category and discover recipes with a cleaner layout, softer
            colors, and better mobile experience.
          </p>
        </div>
        <button className="btn btnSecondary">Fresh daily inspiration</button>
      </div>

      <div className={styles.grid}>
        {categories.length > 0
          ? categories.map((item, index) => {
              const isActive = category === item.strCategory;
              return (
                <button
                  key={item.idCategory || item.strCategory}
                  onClick={() => setCategory(item.strCategory)}
                  className={`${styles.card} ${isActive ? styles.active : ""}`}
                >
                  <div className={styles.iconWrap}>
                    <img
                      src={item.strCategoryThumb || fallbackIcons[index % fallbackIcons.length]}
                      alt={item.strCategory}
                    />
                  </div>
                  <h5>{item.strCategory}</h5>
                  <span>Tap to explore</span>
                </button>
              );
            })
          : fallbackIcons.map((icon, index) => (
              <div key={index} className={`${styles.card} ${styles.skeleton}`}>
                <div className={styles.iconWrap}>
                  <img src={icon} alt="category" />
                </div>
                <h5>Loading</h5>
                <span>Please wait</span>
              </div>
            ))}
      </div>
    </div>
  );
};

export default Categories;
