"use client";
import { useEffect, useState } from "react";
import styles from "../../Styles/StatsSection.module.css";

const stats = [
  { icon: "bi-person", value: 100, label: "Employees" },
  { icon: "bi-diagram-3", value: 150, label: "Projects" },
  { icon: "bi-people", value: 250, label: "Customers" },
  { icon: "bi-globe", value: 2, label: "States" },
];

export default function StatsSection() {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const duration = 2000; // total animation time (2s)
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const newCounts = stats.map((item) =>
        Math.floor(progress * item.value)
      );

      setCounts(newCounts);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, []);

  return (
    <section className={styles.section}>
      <div className="container text-center">
        <h2 className={styles.title}>Our Growing Journey</h2>

        <div className="row g-4 mt-4">
          {stats.map((item, index) => (
            <div key={index} className="col-12 col-sm-6 col-lg-3">
              <div className={styles.card}>
                <i className={`bi ${item.icon} ${styles.icon}`}></i>
                <h3 className={styles.value}>+{counts[index]}</h3>
                <p className={styles.label}>{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}