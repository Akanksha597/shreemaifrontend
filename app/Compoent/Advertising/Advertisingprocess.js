"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const Advertisingprocess = () => {
  const steps = [
    {
      step: "01",
      title: "Campaign Planning & Goal Setting",
      desc: "We understand your objectives, target audience, and budget to define a clear ad strategy.",
    },
    {
      step: "02",
      title: "Creative & Ad Setup",
      desc: "Creative & Ad Setup We design engaging ad creatives and set up campaigns with precise targeting.",
    },
    {
      step: "03",
      title: " Launch & Optimization",
      desc: "We monitor campaigns closely and optimize bids, audiences, and creatives for better performance.",
    },
    { 
      step: "04",
      title: "Performance Tracking",
      desc: "We track conversions, leads, and ROI using advanced analytics tools and insights.",
    },
     {
      step: "05",
      title: "Scaling & Improvement",
      desc: "We scale high-performing campaigns and continuously refine strategies for improved results.",
    },



  ];

  return (
    <section className={styles.processSection}>
      <Container className="text-center text-white">
        <h2 className={`fw-bold mb-5 ${styles.sectionTitle}`}>
          Our Paid Advertising Process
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

export default Advertisingprocess;
