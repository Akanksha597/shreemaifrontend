"use client";
import styles from "../Styles/services.module.css";
import SearchEngineOptimization from "../Compoent/SearchEngineOptimization/SearchEngineOptimization";
import SearchEngineOptimizationwhatsIncluded from "../Compoent/SearchEngineOptimization/Seowhati";
import SearchEngineOptimizationprocess from "../Compoent/SearchEngineOptimization/Seoprocess";
import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function SeoPage() {
  return (
    <>
      <div className={styles.container}>

        {/* HERO */}
        <section className={styles.hero}>
          <h1>Search Engine Optimization (SEO)</h1>
          {/* <p>AFT – Enterprise Services</p> */}
        </section>
       </div>
         <SearchEngineOptimization />
        <SearchEngineOptimizationwhatsIncluded />
        <SearchEngineOptimizationprocess />
      <Testimonials />
      {/* <Mobiletechnologyuse /> */}
      <Letstalk />
    </>

  );
}