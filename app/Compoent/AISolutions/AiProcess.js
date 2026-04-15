"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const AiProcess = () => {
  const steps = [
    {
      step: "01",
      title: "AI Requirement Analysis",
      desc: "We understand your business challenges, data availability, and objectives to identify the right AI use cases.",
    },
    {
      step: "02",
      title: "Solution Design & Planning",
      desc: "We design AI workflows and select suitable models and technologies aligned with your goals.",
    },
    {
      step: "03",
      title: "Development & Integration",
      desc: "We develop and integrate AI features into your existing systems or new products.",
    },
    {
      step: "04",
      title: "Testing & Optimization",
      desc: "We test accuracy, performance, and reliability to ensure consistent and dependable results.",
    },
     {
      step: "05",
      title: "Deployment & Support",
      desc: "We deploy the AI solution and provide ongoing support for improvements, updates, and scalability.",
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

export default AiProcess;
