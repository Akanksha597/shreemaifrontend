"use client";
import Image from "next/image";
import styles from "../../Styles/CompanyOverview.module.css";

export default function CompanyOverview() {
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
              We are a team of designers, developers, and digital strategists
              leveraging Artificial Intelligence to build next-generation digital
              experiences. At Shreem AI, we combine human creativity with machine
              intelligence to deliver smarter, faster, and more impactful solutions.
            </p>

            <p className={styles.desc}>
              Our mission is to revolutionize the digital world through innovation,
              automation, and intelligent systems—empowering businesses to scale,
              optimize workflows, and achieve long-term growth.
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