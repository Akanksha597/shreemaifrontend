


"use client";

import React, { useState, useEffect } from "react";
import { Container, Image } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";
import styles from "../../Styles/Testimonials.module.css";

export default function Testimonials() {
  const [reviews, setReviews] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // ✅ Fetch data from backend
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch("http://srv1524657.hstgr.cloud:5016/api/testimonials");
        const data = await res.json();

        // Optional: only published testimonials
        const filtered = data.filter((item) => item.published !== false);

        setReviews(filtered);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      }
    };

    fetchTestimonials();
  }, []);

  // ✅ Auto slide
  useEffect(() => {
    if (reviews.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [reviews]);

  if (reviews.length === 0) {
    return <p className="text-center py-5">Loading testimonials...</p>;
  }

  return (
    <section className={styles.testimonialsSection}>
      <Container className="text-center py-5 position-relative">
        <h2>Testimonials</h2>
    

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className={styles.centerTestimonial}
          >
            {/* ✅ Image from API */}
            {reviews[currentIndex].image && (
              <Image
                src={reviews[currentIndex].image}
                roundedCircle
                width={100}
                height={100}
                alt={reviews[currentIndex].name}
                className="mb-3 shadow"
              />
            )}

            <p
              className="mt-3 mx-auto"
              style={{ maxWidth: "600px", fontStyle: "italic" }}
            >
              {reviews[currentIndex].message}
            </p>

            <h5 className="mt-2 fw-bold">
              {reviews[currentIndex].name}
            </h5>

            <small>
              {reviews[currentIndex].designation} {" "}
              {reviews[currentIndex].location}
            </small>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className={styles.dotsContainer}>
          {reviews.map((_, index) => (
            <span
              key={index}
              className={`${styles.dot} ${
                currentIndex === index ? styles.activeDot : ""
              }`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>

             {/* Floating side images (static, not from JSON) */}
        <Image
          src="/Assests/cropimage.png"
          roundedCircle
          width={60}
          height={60}
          alt="Floating 1"
          className={`${styles.floatingImage} ${styles.img1}`}
        />

             
        <Image
        src="/Assests/cropimage.png"
          roundedCircle
          width={60}
          height={60}
          alt="Floating 2"
          className={`${styles.floatingImage} ${styles.img2}`}
        />
        <Image
         src="/Assests/cropimage.png"
          roundedCircle
          width={60}
          height={60}
          alt="Floating 3"
          className={`${styles.floatingImage} ${styles.img3}`}
        />
        <Image
         src="/Assests/cropimage.png"
          roundedCircle
          width={60}
          height={60}
          alt="Floating 4"
          className={`${styles.floatingImage} ${styles.img4}`}
        />
      </Container>
    </section>
  );
}
