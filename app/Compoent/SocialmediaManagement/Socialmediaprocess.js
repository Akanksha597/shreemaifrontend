"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const SocialMediaProcess = () => {
  const steps = [
    {
      step: "01",
      title: "Strategy & Planning",
      desc: "We understand your brand, audience, and goals to define a clear social media roadmap.",
    },
    {
      step: "02",
      title: "Content Creation",
      desc: "We design engaging visuals, reels, and copy aligned with your brand identity.",
    },
    {
      step: "03",
      title: "Publishing & Scheduling",
      desc: "We publish content consistently based on platform best practices.",
    },
    {
      step: "04",
      title: "Engagement & Monitoring",
      desc: "We manage comments, messages, and audience interactions to build trust..",
    },
     {
      step: "05",
      title: "Analysis & Optimization",
      desc: "We analyze performance and refine content strategies for better results.",
    },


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

export default SocialMediaProcess;
