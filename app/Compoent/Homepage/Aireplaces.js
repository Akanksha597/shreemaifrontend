"use client";
import Image from "next/image";
import styles from "../../Styles/Aireplaces.module.css";

export default function Aireplaces() {
  return (
    <div className="container py-5">
      <h2 className={`text-center mb-5 fw-bold ${styles.title}`}>
        AI is Transforming the Future
      </h2>

      <div className="row g-4">

        {/* Left Card */}
        <div className="col-lg-4 col-md-12">
          <div className={styles.card}>
            <h5 className="fw-bold">AI + Creativity</h5>
            <p>
              AI doesn’t replace creativity — it amplifies it. 
              Designers and developers can now create faster, smarter, 
              and more impactful experiences.
            </p>

            <div className={styles.imgBox}>
              <div className={styles.imageWrapper}>
              <Image
                src="/Assests/Aireplaces/ai-creative.jpg"
                  alt="student"
                  fill
                 className={styles.image}
              />
            </div>
            </div>
          </div>
        </div>

        {/* Center Card */}
        <div className="col-lg-4 col-md-12">
          <div className={`${styles.card} p-0 overflow-hidden`}>
              <div className={styles.imageWrapper}>
            <Image
              src="/Assests/Aireplaces/Smart Data Decisions.jpg"
               alt="student"
               fill
                 className={styles.image}
            />
            </div>

            <div className={styles.overlayBlue}>
              <h5>Smart Data Decisions</h5>
              <p>
                 AI analyzes user behavior, design patterns, and trends 
                to deliver data-driven decisions that boost performance.
              </p>
            </div>
          </div>
        </div>

        {/* Right Card */}
        <div className="col-lg-4 col-md-12">
          <div className={`${styles.card} p-0 overflow-hidden`}>

            <div className="p-3">
              <h5 className="fw-bold">Future of Business</h5>
              <p>
                AI is reshaping industries and unlocking new opportunities 
                for innovation, automation, and growth.
              </p>
            </div>
              <div className={styles.imageWrapper}>
            <Image
              src="/Assests/Aireplaces/download (1).jpg"
               alt="student"
               fill
                 className={styles.image}
            />
          </div>
          </div>
        </div>

        {/* Bottom Left */}
        <div className="col-lg-6 col-md-12">
          <div className={styles.flexCard}>

            <Image
              src="/Assests/Aireplaces/ecomai.jpg"
              alt="professional"
              width={250}
              height={250}
              className="img-fluid"
            />

            <div className={styles.overlayRed}>
              <h5>AI Economy Boom</h5>
              <p>
                 By 2030, AI is expected to contribute $15.7 trillion 
                to the global economy — the biggest revolution since the internet.
              </p>
            </div>

          </div>
        </div>

        {/* Bottom Right */}
        <div className="col-lg-6 col-md-12">
          <div className={styles.flexCard}>

            <Image
              src="/Assests/Aireplaces/ai adop.jpg"
              alt="leader"
              width={250}
              height={250}
              className="img-fluid"
            />

            <div className={styles.overlayRed}>
              <h5>Adopt AI Today</h5>
              <p>
               Businesses that embrace AI now will lead tomorrow — 
                gaining a competitive edge in speed, innovation, and efficiency.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}