"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const Devprocess = () => {
  const steps = [
    {
      step: "01",
      title: "Requirement Analysis & Planning",
      desc: "We understand your business goals, target audience, and website requirements to plan the right solution.",
    },
    {
      step: "02",
      title: "Design Integration",
      desc: "We design custom robotic solutions including automation architecture, PLC logic, machine vision, and hardware selection.",
    },
    {
      step: "03",
      title: "Development & Functionality",
      desc: "We build, program, and integrate robotic systems — ensuring seamless functioning with your existing machines and processes.",
    },
    {
      step: "04",
      title: "Testing & Optimization",
      desc: "We test performance, security, responsiveness, and compatibility to ensure smooth operation.",
    },
     {
      step: "05",
      title: "Launch & Handover",
      desc: "We deploy the website and provide documentation or training for easy management.",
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

export default Devprocess;
