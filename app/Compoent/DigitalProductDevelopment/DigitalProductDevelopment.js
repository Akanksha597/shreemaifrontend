"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function DigitalProductDevelopment() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
           <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  Digital Product Development
</h2>  
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/Digitalmd/digitaldevp.png"
              alt="Development"
              fill
              className={styles.img}
            />
          </div>

         
        </div>

        {/* RIGHT CONTENT */}
        <div className={styles.content}>
          <h2 className="d-none d-lg-block">Digital Product Development</h2>
          <p>
        At Shreem AI, our Digital Product Development service focuses on building scalable, user-centric digital products that deliver long-term business value. We help businesses transform ideas into reliable digital solutions by combining strategy, design, and technology.</p>

          <p>
        From concept to launch, we develop digital products that are intuitive, secure, and growth-ready, ensuring they meet user needs while aligning with your business objectives.</p>

        </div>
      </div>
    </section>
  );
}