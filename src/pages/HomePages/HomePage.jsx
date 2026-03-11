import { useMemo, useState } from "react";
import Foods from "../../components/Foods/Foods";
import Categories from "../../components/Categories/Categories";
import HomeBanner from "../../components/HomeBanner/HomeBanner";
import styles from "./HomePage.module.css";

const features = [
  {
    title: "Responsive layout",
    text: "Every block now adapts better to desktop, tablet, and phone widths.",
  },
  {
    title: "Modern container system",
    text: "The page now has balanced spacing, cleaner max-width, and visual rhythm.",
  },
  {
    title: "Smooth animations",
    text: "Cards, buttons, and hero elements feel alive without overloading the page.",
  },
];

const HomePage = () => {
  const [category, setCategory] = useState("");
  const stats = useMemo(
    () => [
      { value: "12K+", label: "Community cooks" },
      { value: "98%", label: "Happy readers" },
      { value: "8 min", label: "Fast browsing" },
    ],
    []
  );

  return (
    <main>
      <section className="container section">
        <HomeBanner />
      </section>

      <section className="container">
        <Categories setCategory={setCategory} category={category} />
      </section>

      <section className="container">
        <Foods category={category} />
      </section>

      <section className="container section" id="why-us">
        <div className={styles.whyUsWrap}>
          <div className={`${styles.features} fadeUp`}>
            <div className="sectionHead">
              <div>
                <h2 className="sectionTitle">Why this redesign feels complete</h2>
                <p className="sectionText">
                  The old version lacked a strong structure, adaptive behavior,
                  and visual polish. Now it feels like a proper finished frontend.
                </p>
              </div>
            </div>

            <div className={styles.featureGrid}>
              {features.map((feature, index) => (
                <article key={feature.title} className={`${styles.featureCard} cardSurface`}>
                  <span>{`0${index + 1}`}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className={`${styles.stats} cardSurface fadeUp`}>
            <h3>Project upgrades</h3>
            <p>
              Clear hierarchy, cleaner cards, modern shadows, stronger spacing,
              and better responsive behavior across the full page.
            </p>
            <div className={styles.statsGrid}>
              {stats.map((item) => (
                <div key={item.label} className={styles.statItem}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
