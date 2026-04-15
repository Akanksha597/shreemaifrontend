"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
  "Responsive website design and development",
  "Custom UI implementation or design integration",
  "Performance-optimized and SEO-friendly code",
  "Secure and scalable architecture",
  "Content management system integration",
  "Contact forms and lead capture setup",
  "Cross-browser and device compatibility",
  "Deployment and launch support",
];

export default function WhatsIncluded() {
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