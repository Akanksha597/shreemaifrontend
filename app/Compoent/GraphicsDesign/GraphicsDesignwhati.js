"use client";
import styles from "../../Styles/whatsIncluded.module.css";

const features = [
   "Brand-aligned visual concepts",
   "Social media creatives and ad banners",
   "Marketing materials such as brochures, flyers, and posters",
   "Corporate presentations and pitch decks",
   "Website and landing page graphics",
   "Icons, illustrations, and custom visuals",
   "Print-ready and digital-ready files",
   "Source files and export formats"
];

export default function GraphicsDesignwhatsIncluded() {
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