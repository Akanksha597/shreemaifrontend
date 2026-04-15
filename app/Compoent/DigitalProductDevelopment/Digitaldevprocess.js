"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const DigitalProductDevelopmentProcess = () => {
  const steps = [
    {
      step: "01",
      title: "Product Discovery & Planning",
      desc: "We understand your idea, business goals, and users to define the product vision and roadmap.",
    },
    {
      step: "02",
      title: "Design & Experience Integration",
      desc: "We translate product requirements into intuitive user experiences and clean, engaging interfaces.",
    },
    {
      step: "03",
      title: "Product Development",
      desc: "We build the product using modern technologies with scalability and performance in mind.",
    },
    {
      step: "04",
      title: "Testing & Optimization",
      desc: "We test functionality, performance, and security to ensure a reliable and high-quality product.",
    },
     {
      step: "05",
      title: "Launch & Growth Support",
      desc: "We deploy the product and support continuous improvement and growth post-launch.",
    },
  ];

  return (
    <section className={styles.processSection}>
      <Container className="text-center text-white">
        <h2 className={`fw-bold mb-5 ${styles.sectionTitle}`}>
          Our Digital Product Development Process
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

export default DigitalProductDevelopmentProcess;
