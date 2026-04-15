"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function WebDevelopment() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
          <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  Website Development
</h2>
        
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/development/development1.png"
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
          <h2 className="d-none d-lg-block">Website Development</h2>
          <p>
          At Shreem AI, our Website Development service focuses on building fast, secure, and scalable websites that deliver real business value. We develop websites that not only look great
           but also perform seamlessly across devices, ensuring a smooth user experience and strong online presence.
          </p>

          <p>
            Whether it’s a business website, portfolio, landing page, or custom web solution, we combine modern technologies
             with clean code and best practices to create websites that are reliable, responsive, and growth-ready.
          </p>

        </div>
      </div>
    </section>
  );
}