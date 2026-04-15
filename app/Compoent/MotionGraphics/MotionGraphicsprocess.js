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
      title: "Design & Animation",
      desc: "High-quality visuals and smooth animations are created using brand-aligned colors and styles.",
    },
    {
      step: "04",
      title: "Sound & Finishing",
      desc: "We add transitions, effects, music, or voiceover elements to enhance storytelling.",
    },
     {
      step: "05",
      title: "Review & Final Delivery",
      desc: "We refine the motion graphics based on feedback and deliver final videos in optimized formats.",
    },
  ];

  return (
    <section className={styles.processSection}>
      <Container className="text-center text-white">
        <h2 className={`fw-bold mb-5 ${styles.sectionTitle}`}>
          Our Motion Graphics Process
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
