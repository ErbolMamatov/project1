import mail from "../../assets/mail.svg";
import time from "../../assets/time.svg";
import user from "../../assets/user.svg";
import chicken from "../../assets/chicken.svg";
import view from "../../assets/view.svg";
import homeImg from "../../assets/home-img.png";
import styles from "./HomeBanner.module.css";

const HomeBanner = () => {
  return (
    <section className={styles.hero} id="home">
      <div className={`${styles.text} cardSurface fadeUp`}>
        <div className={styles.hot}>
          <img src={mail} alt="" />
          <span>Hot Recipes</span>
        </div>

        <h1>Cook fresh, vibrant meals that feel premium at home.</h1>
        <p>
          Explore colorful dishes, quick cooking ideas, and restaurant-style
          inspiration in one clean modern food experience.
        </p>

        <div className={styles.tags}>
          <button className="btn btnSecondary">
            <img src={time} alt="" />
            <span>30 Minutes</span>
          </button>
          <button className="btn btnSecondary">
            <img src={chicken} alt="" />
            <span>Protein Rich</span>
          </button>
        </div>

        <div className={styles.textFooter}>
          <div className={styles.user}>
            <div className={styles.userAvatar}>
              <img src={user} alt="" />
            </div>
            <div>
              <h3>John Smith</h3>
              <p>Updated weekly • chef picks</p>
            </div>
          </div>

          <a href="#recipes" className="btn btnPrimary">
            <span>View Recipes</span>
            <img src={view} alt="view" />
          </a>
        </div>
      </div>

      <div className={`${styles.imgWrap} fadeUp`}>
        <div className={`${styles.floatingCard} ${styles.floatingOne} badge floaty`}>
          <strong>+120 recipes</strong>
        </div>
        <div className={`${styles.floatingCard} ${styles.floatingTwo} badge floaty`}>
          Healthy picks
        </div>
        <div className={`${styles.img} cardSurface`}>
          <img src={homeImg} alt="Fresh food presentation" />
        </div>
      </div>
    </section>
  );
};

export default HomeBanner;
