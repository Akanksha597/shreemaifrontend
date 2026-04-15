"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const Sassdevprocess = () => {
  const steps = [
    {
      step: "01",
      title: "Discovery & Product Planning",
      desc: "We understand your idea, target users, and business model to define a clear SaaS roadmap.",
    },
    {
      step: "02",
      title: "Experience & Design Integration",
      desc: "We design intuitive user flows and interfaces for seamless SaaS experiences.",
    },
    {
      step: "03",
      title: " SaaS Development",
      desc: "We build cloud-ready SaaS platforms using modern, scalable technologies.",
    },
    {
      step: "04",
      title: "Testing & Scalability Optimization",
      desc: "We test performance, security, and scalability to ensure reliability at every stage.",
    },
     {
      step: "05",
      title: "Launch & Growth Support",
      desc: "We deploy the SaaS product and support ongoing enhancements, optimization, and scaling.",
    },
  ];

  return (
    <section className={styles.processSection}>
      <Container className="text-center text-white">
        <h2 className={`fw-bold mb-5 ${styles.sectionTitle}`}>
          Our SaaS Product Development Process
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

export default Sassdevprocess;
