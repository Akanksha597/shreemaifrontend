"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const GraphicsDesignprocess = () => {
  const steps = [
    {
      step: "01",
      title: "Discovery & Creative Brief",
      desc: "We understand your business, target audience, brand guidelines, and design requirements to define the creative direction.",
    },
    {
      step: "02",
      title: "Concept Development",
      desc: "We brainstorm ideas and create design concepts that align with your brand personality and marketing objectives.",
    },
    {
      step: "03",
      title: "Design Creation",
      desc: "High-quality visuals are designed using the right color schemes, typography, and layout principles.",
    },
    {
      step: "04",
      title: "Review & Refinement",
      desc: "We refine the designs based on your feedback to ensure clarity, consistency, and perfection.",
    },
     {
      step: "05",
      title: "Final Delivery",
      desc: "All approved designs are delivered in organized, ready-to-use formats for digital and print use.",
    },
  ];

  return (
    <section className={styles.processSection}>
      <Container className="text-center text-white">
        <h2 className={`fw-bold mb-5 ${styles.sectionTitle}`}>
          Our Brand Identity Design Process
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

export default GraphicsDesignprocess;
