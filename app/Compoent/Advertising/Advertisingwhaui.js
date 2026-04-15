"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
    "Campaign strategy and audience targeting",
    "Google Ads and search campaigns",
    "Social media ads on Meta and other platforms",
    "Creative ad copies and visuals",
    "Conversion tracking and pixel setup",
    "Landing page optimization recommendations",
    "Budget optimization and bid management",
    "Performance reports and insights"
];


export default function AdvertisingwhatsIncluded() {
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