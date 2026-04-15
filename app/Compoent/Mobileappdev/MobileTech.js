"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container } from "react-bootstrap";
import styles from "../../Styles/techno.module.css";

export default function Mobiletechnologyuse() {
  const logos = [
    "react.jpg",
    "nextjs.jpg",
    "nodejs.jpg",
    "wordpress.png",
    "html5.jpg",
    "css.jpg",
  ];

  return (
    <section className={`py-5 text-center ${styles.techSection}`}>
      <Container>
        <h2 className={`fw-bold mb-5 ${styles.sectionTitle}`}>
          Technologies We Use
        </h2>

        <div className={styles.techGrid}>
          {logos.map((logo, i) => (
            <div key={i} className={styles.techBox}>
              <img
                src={`/Assests/development/${logo}`}
                alt="tech"
                className={styles.techImage}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}