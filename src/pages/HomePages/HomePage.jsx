import Foods from "../../components/Foods/Foods";
import Categories from "../../components/Categories/Categories";
import HomeBanner from "../../components/HomeBanner/HomeBanner";
import { useState } from "react";
import styles from "./HomePage.module.css";

// props

const HomePage = () => {
  const [category, setCategory] = useState("");

  return (
    <div>
      <section className="container">
        <HomeBanner />
      </section>
      <section className="container">
        <Categories setCategory = {setCategory}/>
      </section>
      <section className="container">
        <Foods category={category} />
      </section>
      <section></section>
      <section></section>
      <section></section>
    </div>
  );
};

export default HomePage;
