"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const BrandIdentityprocess = () => {
  const steps = [
    {
      step: "01",
      title: "Brand Discovery & Research",
      desc: "We understand your business, values, target audience, and competitors to define a clear brand direction.",
    },
    {
      step: "02",
      title: "Strategy & Concept Development",
      desc: "We develop brand concepts that reflect your personality, positioning, and long-term vision.",
    },
    {
      step: "03",
      title: "Visual Identity Design",
      desc: "Creation of logo, colors, typography, and supporting visual elements aligned with the brand strategy.",
    },
    {
      step: "04",
      title: "Brand Guidelines Creation",
      desc: "We document rules for consistent brand usage across all platforms and materials.",
    },
     {
      step: "05",
      title: "Refinement & Final Delivery",
      desc: "We refine the identity based on feedback and deliver all assets in a structured, ready-to-use format.",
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

export default BrandIdentityprocess;
