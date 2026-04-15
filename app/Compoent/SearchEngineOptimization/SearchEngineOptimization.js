"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function SearchEngineOptimization() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
           <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  Search Engine Optimization (SEO)
</h2>  
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/Digitalmd/seo1.png"
              alt="Search Engine Optimization"
              fill
              className={styles.img}
            />
          </div>

          {/* <div className={styles.smallImg}>
            <Image
              src="/Assests/development/development1.png"
              alt="Develpment"
              fill
              className={styles.img}
            />
          </div> */}
        </div>

        {/* RIGHT CONTENT */}
        <div className={styles.content}>
          <h2 className="d-none d-lg-block">Search Engine Optimization (SEO)</h2>
          <p>
      At Shreem AI, our SEO services are designed to improve your online visibility, attract high-quality traffic, and generate consistent organic growth. We focus on data-driven strategies that help your business rank higher on search engines while delivering long-term, sustainable results.
          </p>

          <p>
   By combining technical optimization, content strategy, and performance analysis, we ensure your website is optimized for both search engines and real users.

          </p>

        </div>
      </div>
    </section>
  );
}