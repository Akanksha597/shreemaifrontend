"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
 "Performance-driven campaign strategy",
 "Multi-platform campaign setup and management",
 "Audience segmentation and retargeting",
 "Creative ad copies and visuals",
 "Conversion tracking and analytics setup",
 "Funnel and landing page optimization support",
 "Budget optimization and scaling strategies",
 "Detailed performance reports and insights"
];


export default function PerformanceCampaignswhatsIncluded() {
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