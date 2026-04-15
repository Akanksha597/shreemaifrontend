// components/HeroSection.js
import { color } from "framer-motion";
import styles from "../../Styles/Letstalk.module.css";

export default function Letstalk() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-7 col-md-12">
            <h2 className={styles.title}>
           Let’s Build Your AI-Powered Digital Future
            </h2> 
            <h6 className={styles.subtitle}>Book a free consultation and see how AI can transform your business.</h6>

            <button className={styles.btn}>
              Let’s Talk Now →
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-5 d-none d-lg-block">
            <div className={styles.imageWrapper}>
              <img
                src="/Assests/homepageletstalk.jpg"   // 👈 put your image in public folder
                alt="AI"
                className={styles.image}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}