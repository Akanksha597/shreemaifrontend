"use client";

import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../../Styles/Process.module.css";

const PerformanceCampaignsprocess = () => {
  const steps = [
    {
      step: "01",
      title: "Goal Definition & KPI Setup",
      desc: "We define campaign objectives, target metrics, and clear success benchmarks aligned with your business goals.",
    },
    {
      step: "02",
      title: "Strategy & Funnel Planning",
      desc: "We design conversion-focused funnels and audience journeys to maximize leads and ROI.",
    },
    {
      step: "03",
      title: "Campaign Execution",
      desc: "We launch and manage campaigns across platforms with continuous testing and optimization.",
    },
    {
      step: "04",
      title: "Performance Monitoring",
      desc: "We track conversions, cost metrics, and engagement in real time using analytics tools.",
    },
     {
      step: "05",
      title: " Scaling & Optimization",
      desc: "We scale winning campaigns and refine underperforming areas to improve overall performance.",
    },
     

  ];

 return (
    <section className={styles.processSection}>
      <Container className="text-center text-white">
        <h2 className={`fw-bold mb-5 ${styles.sectionTitle}`}>
          Our Performance Campaigns Process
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

export default PerformanceCampaignsprocess;
