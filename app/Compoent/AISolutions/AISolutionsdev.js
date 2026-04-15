"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function AiSolution() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
           <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  AI Solutions
</h2>  
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/Digitalmd/aisoulation.png"
              alt="Development"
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
          <h2 className="d-none d-lg-block">AI Solutions</h2>
          <p>
        At Shreem AI, our AI Solutions are designed to help businesses work smarter, faster, and more efficiently using practical artificial intelligence. We focus on implementing AI-driven features that enhance decision-making, improve customer experiences, and optimize business operations.
          </p>

          <p>
            From intelligent automation to data-driven insights, our AI solutions are tailored to your business needs, ensuring real-world impact without unnecessary complexity.
          </p>

        </div>
      </div>
    </section>
  );
}