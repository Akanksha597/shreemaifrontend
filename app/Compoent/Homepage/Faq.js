"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

const faqData = [
  {
    question: "What does your company specialize in?",
    answer:
      "We deliver end-to-end digital solutions including UI/UX design, branding, web development, and AI-powered digital marketing.",
  },
  {
    question: "How do you use AI in your services?",
    answer:
      "We use AI for data-driven decision making, automation, enhanced user experiences, and scalable business growth.",
  },
  {
    question: "What makes your approach unique?",
    answer:
      "We combine human creativity with AI, focusing on strategy, automation, and performance-driven execution.",
  },
  {
    question: "What is your vision?",
    answer:
      "To empower businesses with intelligent, scalable solutions that create measurable growth and strong brand connections.",
  },
  {
    question: "What is your mission?",
    answer:
      "To become a globally trusted brand delivering innovative digital solutions and driving sustainable success.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold" style={{ fontSize: "2.5rem" }}>
          ❓ Frequently Asked Questions
        </h2>
        <p className="text-muted">
          Everything you need to know about our services
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-8">
          {faqData.map((faq, index) => (
            <motion.div
              key={index}
              className="mb-3 p-3 rounded-4 shadow-sm"
              style={{ cursor: "pointer", background: "#ffffff" }}
              onClick={() => toggleFAQ(index)}
              whileHover={{ scale: 1.02 }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-semibold">{faq.question}</h5>
                <span style={{ fontSize: "1.5rem" }}>
                  {activeIndex === index ? "−" : "+"}
                </span>
              </div>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="mt-3 text-muted">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
