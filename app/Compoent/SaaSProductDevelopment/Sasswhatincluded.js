"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
   "SaaS product strategy and architecture planning",
   "UI/UX design integration",
   "Cloud-based frontend and backend development",
   "Secure authentication and role management",
   "API and third-party service integrations",
   "Performance, scalability, and security testing",
   "Deployment and cloud hosting setup",
   "Post-launch support and optimization"
];

export default function SasswhatsIncluded() {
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