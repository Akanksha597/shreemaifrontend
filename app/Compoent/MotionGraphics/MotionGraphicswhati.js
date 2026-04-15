"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
   "Animated brand videos and promotional visuals",
   "Explainer videos for products and services",
   "Social media motion creatives and reels",
   "Logo animations and brand intros",
   "UI animations and micro-interactions",
   "Infographics and animated presentations",
   "Voiceover-ready and music-synced videos",
   "Platform-optimized export files"
];

export default function MotionGraphicswhatsIncluded() {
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