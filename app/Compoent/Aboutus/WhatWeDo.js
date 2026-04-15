"use client";

import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

const services = [
  {
    icon: "🎨",
    title: "Designing",
    desc: "UI/UX, Branding & Creative Design",
    color: "#ff6b6b",
  },
  {
    icon: "💻",
    title: "Development",
    desc: "Web & App Development Solutions",
    color: "#4dabf7",
  },
  {
    icon: "📈",
    title: "Digital Marketing",
    desc: "SEO, Ads & Growth Marketing",
    color: "#51cf66",
  },
];

export default function WhatWeDo() {
  return (
    <section style={{ background: "#0f172a", padding: "80px 0" }}>
      <div className="container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <h2 style={{ color: "#fff", fontSize: "2.8rem", fontWeight: "700" }}>
            What We Do
          </h2>
          <p style={{ color: "#94a3b8" }}>
            Powerful solutions to grow your business digitally 
          </p>
        </motion.div>

        {/* Cards */}
        <div className="row g-4">
          {services.map((item, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -12 }}
                style={{
                  background: "#111827",
                  borderRadius: "18px",
                  padding: "30px",
                  textAlign: "center",
                  border: "1px solid #1f2937",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Top Gradient Line */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "4px",
                    background: `linear-gradient(90deg, ${item.color}, transparent)`,
                  }}
                />

                {/* Icon Circle */}
                <div
                  style={{
                    width: "70px",
                    height: "70px",
                    margin: "0 auto 20px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "30px",
                    background: `${item.color}20`,
                    color: item.color,
                  }}
                >
                  {item.icon}
                </div>

                {/* Title */}
                <h4 style={{ color: "#fff", fontWeight: "600" }}>
                  {item.title}
                </h4>

                {/* Desc */}
                <p style={{ color: "#9ca3af", marginTop: "10px" }}>
                  {item.desc}
                </p>

                {/* Hover Glow */}
                <div
                  style={{
                    position: "absolute",
                    width: "200px",
                    height: "200px",
                    background: item.color,
                    opacity: 0.1,
                    filter: "blur(80px)",
                    bottom: "-50px",
                    right: "-50px",
                  }}
                />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
