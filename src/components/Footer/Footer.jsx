import styles from "./Footer.module.css";
import logo from "../../assets/logo.svg";

const Footer = () => {
  return (
    <footer className={styles.footer} id="contact">
      <div className="container">
        <div className={`${styles.top} cardSurface`}>
          <div>
            <img className={styles.logo} src={logo} alt="Foodyland" />
            <h2>Let’s make your food project look portfolio-ready.</h2>
            <p>
              Responsive sections, clean container spacing, modern cards, and
              lively animations were added to make this frontend feel complete.
            </p>
          </div>
          <form className={styles.form}>
            <input type="email" placeholder="Enter your email" />
            <button type="button" className="btn btnPrimary">
              Subscribe
            </button>
          </form>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 Foodyland. Crafted with a modern responsive redesign.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
