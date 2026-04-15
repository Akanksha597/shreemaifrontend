"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function PerformanceCampaigns() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
           <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  Performance Campaigns
</h2>  
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/Digitalmd/googlean.png"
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
          <h2 className="d-none d-lg-block">Performance Campaigns</h2>
          <p>
    At Shreem AI, our Performance Campaigns are designed to deliver measurable business outcomes through data-driven digital marketing strategies. We focus on campaigns that drive leads, conversions, and revenue by continuously optimizing performance across platforms.
          </p>

          <p>
   By combining creative strategy, precise targeting, and real-time analytics, we ensure every campaign is optimized for maximum return on investment.

          </p>

        </div>
      </div>
    </section>
  );
}