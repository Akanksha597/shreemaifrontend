"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
  "AI-powered tools and feature implementation",
  "Intelligent chatbots and virtual assistants",
  "Predictive analytics and business insights",
  "Recommendation systems and personalization",
  "AI integration with websites and applications",
  "Data analysis and visualization dashboards",
  "AI model deployment and testing",
  "Documentation and usage guidelines"
];

export default function AiwhatsIncluded() {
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