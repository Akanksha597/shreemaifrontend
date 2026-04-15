"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
    "Logo design and logo variations",
    "Brand color palette and typography system",
    "Visual language and design style guidelines",
    "Brand usage rules and consistency standards",
    "Business cards, letterheads, and stationery design",
    "Social media branding templates",

    "Brand presentation and mockups",
    "Complete brand guideline document"
];

export default function BrandIdentitywhatsIncluded() {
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