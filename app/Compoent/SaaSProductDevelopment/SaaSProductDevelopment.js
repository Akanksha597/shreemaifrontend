"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function SassDevelopment() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
           <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  SaaS Product Development
</h2>  
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/Digitalmd/sass.png"
              alt="Development"
              fill
              className={styles.img}
            />
          </div>

         
        </div>

        {/* RIGHT CONTENT */}
        <div className={styles.content}>
          <h2 className="d-none d-lg-block">SaaS Product Development</h2>
          <p>
         At Shreem AI, our SaaS Product Development service focuses on building secure, scalable, and user-centric software solutions delivered through the cloud. We help businesses transform ideas into reliable SaaS products that offer seamless user experiences and long-term growth potential.
          </p>

          <p>
           From MVP to full-scale platforms, we design and develop SaaS products that are performance-driven, easy to manage, and ready to scale with your business.
          </p>

        </div>
      </div>
    </section>
  );
}