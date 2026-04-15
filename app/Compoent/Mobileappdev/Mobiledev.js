"use client";
import styles from "../../Styles/development.module.css";
import Image from "next/image";

export default function MobileDevelopment() {
  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
      <h2 className={`${styles.smallheading} d-block d-lg-none`}>
  Mobile Application Development
</h2>  
        {/* LEFT IMAGES */}
        <div className={styles.imageBox}>
          <div className={styles.mainImg}>
            <Image
              src="/Assests/Mobiledelopment/mobiledev.png"
              alt="Development"
              fill
              className={styles.img}
            />
          </div>

         
        </div>

        {/* RIGHT CONTENT */}
        <div className={styles.content}>
          <h2 className="d-none d-lg-block">Mobile Application Development</h2>
          <p>
          At Shreem AI, our Mobile Application Development service is focused on creating high-performance, user-friendly mobile apps that solve real business problems. We design and develop applications that offer seamless user experiences, strong functionality, and long-term scalability.
          </p>

          <p>
            From business apps to customer-facing solutions, we build mobile applications for both Android and iOS platforms, ensuring smooth performance, intuitive navigation, and secure architecture.
          </p>

        </div>
      </div>
    </section>
  );
}