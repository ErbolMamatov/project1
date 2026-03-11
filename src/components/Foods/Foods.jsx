import { useEffect, useMemo, useState } from "react";
import style from "./Foods.module.css";
import { apiCategories } from "../../service/categoriesApi";

const Foods = ({ category }) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!category) return;

    setLoading(true);
    setError(false);

    apiCategories
      .getFoodsByCategory(category)
      .then((data) => setMeals(data || []))
      .catch(() => {
        setMeals([]);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [category]);

  const visibleMeals = useMemo(() => meals.slice(0, 8), [meals]);

  return (
    <div id="recipes" className="section fadeUp">
      <div className="sectionHead">
        <div>
          <h2 className="sectionTitle">
            {category ? `${category} recipes` : "Popular recipes"}
          </h2>
          <p className="sectionText">
            Smooth cards, better spacing, and responsive layout so the project
            looks finished on laptop, tablet, and phone.
          </p>
        </div>
        <div className={style.summaryBadge}>Top rated picks</div>
      </div>

      {loading ? (
        <div className={style.grid}>
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className={`${style.card} ${style.skeleton}`} />
          ))}
        </div>
      ) : error ? (
        <div className={`${style.empty} cardSurface`}>
          <h3>Couldn’t load recipes right now</h3>
          <p>Please check your internet or API connection and try again.</p>
        </div>
      ) : (
        <div className={style.grid}>
          {visibleMeals.map((food, index) => (
            <article
              key={food.idMeal}
              className={`${style.card} cardSurface`}
              style={{ animationDelay: `${index * 0.06}s` }}
            >
              <div className={style.imageWrap}>
                <img src={food.strMealThumb} alt={food.strMeal} />
              </div>
              <div className={style.content}>
                <div className={style.meta}>
                  <span>{category}</span>
                  <span>Easy cook</span>
                </div>
                <h3>{food.strMeal}</h3>
                <p>
                  Beautifully presented recipe card with clean typography and a
                  premium portfolio look.
                </p>
                <button className="btn btnPrimary">See details</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Foods;
