"use client";
import styles from "../Styles/services.module.css";
import GraphicsDesign from "../Compoent/GraphicsDesign/GraphicsDesign";
import GraphicsDesignwhatsIncluded from "../Compoent/GraphicsDesign/GraphicsDesignwhati";
import GraphicsDesignprocess from "../Compoent/GraphicsDesign/GraphicsDesignprocess";
import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function GraphicsDesignPage() {
  return (
    <>
      <div className={styles.container}>

        {/* HERO */}
        <section className={styles.hero}>
          <h1>Graphics Design</h1>
          {/* <p>AFT – Enterprise Services</p> */}
        </section>
       </div>
        <GraphicsDesign />
      <GraphicsDesignwhatsIncluded />
      <GraphicsDesignprocess />
      <Testimonials />
      {/* <Mobiletechnologyuse /> */}
      <Letstalk />
    </>

  );
}