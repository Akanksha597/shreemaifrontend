"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const UIUXProcess = () => {
  const steps = [
    {
      step: "01",
      title: "Research & Requirement Gathering",
      desc: "We understand your business, study your users, analyze competitors, and define goals.",
    },
    {
      step: "02",
      title: "Wireframing & Information Architecture",
      desc: "Low-fidelity wireframes and sitemap structure to outline the core experience.",
    },
    {
      step: "03",
      title: "Visual Design & Branding Alignment",
      desc: "Creation of pixel-perfect UI using your brand colors, typography, and visual identity.",
    },
    {
      step: "04",
      title: "Interactive Prototyping",
      desc: "Clickable prototypes that demonstrate user flow and experience.",
    },
     {
      step: "05",
      title: "Design System & Handoff",
      desc: "Complete design system + organized Figma files for seamless development.",
    },

    {
      step: "06",
      title: "Revisions & Final Delivery",
      desc: "We refine the design based on your feedback and deliver all assets.",
    },


  ];

  return (
    <section className={styles.processSection}>
      <Container className="text-center text-white">
        <h2 className={`fw-bold mb-5 ${styles.sectionTitle}`}>
          Our UI/UX Design Process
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

export default UIUXProcess;
