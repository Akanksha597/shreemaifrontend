"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function SocialMediaManagement() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
        
        {/* LEFT IMAGES */}
  <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  Social Media Management
</h2>
        <div className={styles.imageBox}>
         
          <div className={styles.mainImg}>
            
            <Image
              src="/Assests/Digitalmd/socialm.png"
              alt="Social Media Management"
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
<h2 className="d-none d-lg-block">
  Social Media Management
</h2>
          <p>
     At Shreem AI, our Social Media Management services are designed to build a strong digital presence and meaningful connections between your brand and your audience. We focus on creating consistent, engaging, and brand-aligned content that increases visibility, trust, and engagement across platforms.
          </p>

          <p>
   From content creation to community management, we handle your social media presence end-to-end, helping your brand stay active, relevant, and growth-focused.

          </p>

        </div>
      </div>
    </section>
  );
}