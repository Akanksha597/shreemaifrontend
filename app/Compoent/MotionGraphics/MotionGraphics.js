"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function MotionGraphics() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
           <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  Motion Graphics
</h2>  
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/Digitalmd/mographics.png"
              alt="Motion Graphics"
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
          <h2 className="d-none d-lg-block">Motion Graphics</h2>
          <p>
        At Shreem AI, our Motion Graphics service brings ideas to life through visually engaging animations that communicate your message quickly and effectively. We combine storytelling, design, and animation to create motion content that captures attention, explains concepts, and strengthens brand presence.
          </p>

          <p>
       From promotional videos to explainer animations, our motion graphics are designed to boost engagement, improve retention, and enhance your brand’s digital communication across multiple platforms.

          </p>

        </div>
      </div>
    </section>
  );
}