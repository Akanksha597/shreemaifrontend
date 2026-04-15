"use client";
import Image from "next/image";
import styles from "../../Styles/CompanyOverview.module.css";

export default function Companyinfo() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className="row align-items-center g-4 g-md-5">

          {/* LEFT IMAGE */}
          <div className="col-lg-5 order-2 order-lg-1">
            <div className={styles.imageWrapper}>
              <Image
                src="/Assests/Aireplaces/ai adop.jpg"
                alt="Shreem AI"
                width={600}
                height={400}
                className={styles.image}
              />

              {/* Overlay Card */}
              <div className={styles.overlayCard}>
                {[
                  "AI-Driven Innovation",
                  "Smart Automation",
                  "Creative Intelligence",
                  "Digital Transformation",
                  "Scalable Solutions",
                  "Future-Ready Technology",
                ].map((item, index) => (
                  <p key={index}>{item}</p>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="col-lg-6 order-1 order-lg-2">
            <p className={styles.tag}>ABOUT SHREEM AI</p>

            <h2 className={styles.heading}>
              Transforming Ideas into Intelligent Digital Experiences
            </h2>

            <p className={styles.desc}>
             Founded with a passion for innovation and human-centered design, our journey began with a simple goal: to make technology smarter, design more intuitive, and businesses more efficient.

Over the years, we’ve evolved into a full-fledged IT and creative solutions company delivering end-to-end services from UI/UX & branding to web development and AI-powered digital marketing.

</p>

            <p className={styles.desc}>
             Our mission is simple, combine the intelligence of AI with the art of human creativity to help brands grow smarter in the digital world.
            </p>

            <div className={styles.cards}>
              <div className={styles.cardLight}>
                <div className={styles.icon}>🚀</div>
                <h5>AI-Powered Strategy</h5>
                <p>
                  We design data-driven strategies that enhance decision-making
                  and unlock new business opportunities.
                </p>
              </div>

              <div className={styles.cardBlue}>
                <div className={styles.icon}>🤖</div>
                <h5>Automation & Intelligence</h5>
                <p>
                  We streamline processes with smart automation, improving
                  efficiency, productivity, and scalability.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}