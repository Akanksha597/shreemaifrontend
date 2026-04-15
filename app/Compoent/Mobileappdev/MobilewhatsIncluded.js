"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
    "Android and iOS application development",
    "Cross-platform or native app solutions",
    "Clean and scalable app architecture",
    "API integration and backend connectivity",
    "User authentication and data security",
    "Performance optimization and testing",
    "App store deployment support",
    "Post-launch technical assistance"
];

export default function MobilewhatsIncluded() {
  return (
    <section className={styles.section}>
      <div className="container">
        
        <div className={styles.wrapper}>
          
          {/* LEFT SIDE */}
          <div className={styles.left}>
            <h2>What’s Included</h2>
            <p>
              We provide everything required to design, build, and launch a
              high-performing digital product with modern technologies.
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className={styles.right}>
            {features.map((item, index) => (
              <div key={index} className={styles.feature}>
                <span>{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}