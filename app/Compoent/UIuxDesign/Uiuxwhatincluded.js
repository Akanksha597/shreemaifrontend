"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
 "Complete user research & competitor analysis",
 "Wireframes for all screens/pages",
 "High-Fidelity UI design (Web & Mobile)",
 "Interactive prototype",
 "Design system & UI kit",
 "Revisions + Handoff for developers"

];

export default function UiuxwhatsIncluded() {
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