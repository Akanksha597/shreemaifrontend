"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function GraphicsDesign() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
           <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  Graphics Design
</h2>  
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/Digitalmd/Grafigd.png"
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
          <h2 className="d-none d-lg-block">Graphics Design</h2>
          <p>
        At Shreem AI, our Graphics Design service focuses on creating visually compelling designs that communicate your brand message clearly and leave a lasting impression. We combine creativity, strategy, and design principles to craft visuals that not only look attractive but also drive engagement and brand recall.
          </p>

          <p>
         From marketing creatives to corporate visuals, our designs are tailored to align with your brand identity and business goals. We design for both digital and print platforms, ensuring consistency, clarity, and impact across every touchpoint.


          </p>

        </div>
      </div>
    </section>
  );
}