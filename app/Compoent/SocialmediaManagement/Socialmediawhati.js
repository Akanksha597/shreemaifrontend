"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
  "Social media strategy and content planning",
  "Platform management for Instagram, Facebook, LinkedIn, and more",
  "Creative posts, reels, and story designs",
  "Captions, hashtags, and content copywriting",
  "Content calendar and posting schedule",
  "Community engagement and inbox management",
  "Performance tracking and analytics reports",
  "Brand consistency across platforms"
];


export default function SocialMediaManagementwhatsIncluded() {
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