"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const MotionGraphicsprocess = () => {
  const steps = [
    {
      step: "01",
      title: "Concept & Script Development",
      desc: "We understand your objective, audience, and message, then create a clear concept and script.",
    },
    {
      step: "02",
      title: "Storyboarding & Visual Planning",
      desc: "We design storyboards to visualize the flow, timing, and transitions before animation begins.",
    },
    {
      step: "03",
      title: " Website Audit & Research",
      desc: "We analyze your website, competitors, and target keywords to identify growth opportunities.",
    },
    {
      step: "04",
      title: "Strategy & Planning",
      desc: "We define an SEO roadmap based on search intent, industry trends, and business goals.",
    },
     {
      step: "05",
      title: "On-Page & Technical Optimization",
      desc: "We optimize site structure, content, speed, and technical elements for better rankings.",
    },
     {
      step: "06",
      title: " Content & Authority Building",
      desc: "We improve content quality and optimize for relevance and search visibility.",
    },
    {
      step: "07",
      title: "Monitoring & Growth",
      desc: "We track rankings, traffic, and conversions to continuously improve performance.",
    }

  ];

  return (
    <section className={styles.processSection}>
      <Container className="text-center text-white">
        <h2 className={`fw-bold mb-5 ${styles.sectionTitle}`}>
          Our Search Engine Optimization Process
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

export default MotionGraphicsprocess;
