"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const Mobiledevprocess = () => {
  const steps = [
    {
      step: "01",
      title: "Requirement Analysis & App Planning",
      desc: "We understand your business objectives, target users, and app features to define a clear roadmap.",
    },
    {
      step: "02",
      title: "UI/UX Design Integration",
      desc: "We implement intuitive and visually consistent designs for smooth app experiences.",
    },
    {
      step: "03",
      title: "App Development",
      desc: "We develop secure, high-performing mobile applications using modern frameworks.",
    },
    {
      step: "04",
      title: "Testing & Quality Assurance",
      desc: "We test usability, performance, security, and device compatibility thoroughly.",
    },
     {
      step: "05",
      title: " Launch & Support",
      desc: "We assist with app store submission and provide post-launch support as needed.",
    },
  ];

  return (
    <section className={styles.processSection}>
      <Container className="text-center text-white">
        <h2 className={`fw-bold mb-5 ${styles.sectionTitle}`}>
          Our Website Development Process
        </h2>

        <Row>
          {steps.map((item, i) => (
            <Col md={4} sm={6} key={i}>
              <div className={styles.processBox}>
                <span>{item.step}</span>
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Mobiledevprocess;
