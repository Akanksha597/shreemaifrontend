"use client";
import React from "react";
import {
  FaCheckCircle,
  FaBullseye,
  FaLayerGroup,
  FaCogs,
} from "react-icons/fa";
import styles from "../../Styles/ValuesSection.module.css";

const values = [
  {
    title: "Quality Driven",
    desc: "We deliver high-quality solutions with precision.",
    icon: <FaCheckCircle />,
  },
  {
    title: "Client Focused",
    desc: "Your success is our top priority.",
    icon: <FaBullseye />,
  },
  {
    title: "End-to-End Solutions",
    desc: "We handle everything from start to finish.",
    icon: <FaLayerGroup />,
  },
  {
    title: "Latest Technologies",
    desc: "Using modern tools for best performance.",
    icon: <FaCogs />,
  },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.section}>
      <div className="container">

        <div className="text-center mb-5">
          <h2 className={styles.heading}>Why Choose Us</h2>
          <div className={styles.underline}></div>
        </div>

        <div className="row">
          {values.map((item, index) => (
            <div key={index} className="col-12 col-sm-6 col-lg-3 mb-4">
              <div className={styles.card}>
                <div className={styles.iconWrapper}>
                  {item.icon}
                </div>
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}