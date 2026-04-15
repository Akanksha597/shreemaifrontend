"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function UIUXDesign() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
           <h2 className={`${styles.smallheading} d-block d-lg-none`}>
UI/UX Design
</h2>  
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/Digitalmd/uiux.png"
              alt="UI/UX Design"
              fill
              className={styles.img}
            />
          </div>

         
        </div>

        {/* RIGHT CONTENT */}
        <div className={styles.content}>
          <h2 className="d-none d-lg-block">UI/UX Design</h2>
          <p>
      At Shreem AI, our UI/UX Design service focuses on creating digital experiences that are intuitive, visually appealing, and conversion-driven. We combine user research, behavior psychology, and modern design systems to ensure every interface is easy to use and memorable.
          </p>

          <p>
           Our design process includes understanding your brand, mapping your customer journey, and crafting pixel-perfect layouts that improve engagement, reduce friction, and deliver measurable results. Whether you're designing a website, mobile app, SaaS platform, or dashboard — we ensure high usability and a consistent visual identity across all screens.
          </p>

        </div>
      </div>
    </section>
  );
}