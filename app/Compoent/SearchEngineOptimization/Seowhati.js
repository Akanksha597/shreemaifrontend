"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
   "Website SEO audit and performance analysis",
   "Keyword research and search intent mapping",
   "On-page SEO optimization",
   "Technical SEO improvements",
   "Content optimization and SEO recommendations",
   "Local SEO setup and optimization",
   "Monthly performance tracking and reports",
   "Continuous optimization and improvements"
];


export default function SearchEngineOptimizationwhatsIncluded() {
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