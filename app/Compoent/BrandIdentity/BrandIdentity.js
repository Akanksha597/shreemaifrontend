"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function BrandIdentity() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
           <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  Brand Identity Design
</h2>  
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/Digitalmd/Brand.png"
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
          <h2 className="d-none d-lg-block">Brand Identity Design</h2>
          <p>
         At Shreem AI, our Brand Identity Design service is focused on building strong, consistent, and memorable brands. We help businesses define who they are and how they are perceived through thoughtfully crafted visual identities that reflect their values, vision, and personality.
          </p>

          <p>
           From startups to growing businesses, we create brand identities that build trust, improve recognition, and create an emotional connection with your audience across all platforms, both digital and offline.


          </p>

        </div>
      </div>
    </section>
  );
}