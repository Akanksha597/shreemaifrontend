"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function Advertising() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
           <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  Paid Advertising (Ads)
</h2>  
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/Digitalmd/adS.png"
              alt="Paid Advertising"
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
          <h2 className="d-none d-lg-block">Paid Advertising (Ads)</h2>
          <p>
    At Shreem AI, our Paid Advertising services are focused on delivering measurable results through targeted, data-driven ad campaigns. We create and manage ads that attract the right audience, generate quality leads, and maximize return on investment.
          </p>

          <p>
  From search ads to social media and display campaigns, we design ad strategies that align with your business goals while continuously optimizing performance.
          </p>

        </div>
      </div>
    </section>
  );
}