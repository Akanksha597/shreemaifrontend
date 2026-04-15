"use client";

import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaLightbulb, FaUsers, FaShieldAlt, FaStar } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

export default function CareerVision() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const values = [
    {
      title: "Innovation",
      icon: <FaLightbulb />,
    },
    {
      title: "Teamwork",
      icon: <FaUsers />,
    },
    {
      title: "Integrity",
      icon: <FaShieldAlt />,
    },
    {
      title: "Excellence",
      icon: <FaStar />,
    },
  ];

  return (
    <section className="py-5" style={{ background: "#f8f9fa" }}>
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold display-5">
            More Than Just a Career
          </h2>
          <p className="text-muted mt-3">
            By 2030, AI is expected to contribute 
            <span className="fw-bold text-primary"> $15.7 trillion </span> 
            to the global economy — making it the biggest business revolution since the internet.
          </p>
          <p className="fw-semibold text-dark">
            We believe in growth, innovation, and empowering people to succeed
          </p>
        </div>

        {/* Highlight Card */}
        <div 
          className="p-4 p-md-5 rounded-4 text-black mb-5"
          style={{
            background: "linear-gradient(90deg, #FDFBCA 0%, #F9C60C 41.35%, #FFF2C0 61.54%, #FEFDF8 100%)",
          }}
          data-aos="zoom-in"
        >
          <h4 className="fw-bold">
            Shape Your Future with AI & Innovation 🚀
          </h4>
          <p className="mb-0">
            Join a team that is redefining the future with cutting-edge technology and meaningful impact.
          </p>
        </div>

        {/* Values Section */}
        <div className="text-center mb-4" data-aos="fade-up">
          <h3 className="fw-bold">What Defines Us</h3>
        </div>

        <div className="row g-4">
          {values.map((item, index) => (
            <div
              key={index}
              className="col-12 col-sm-6 col-lg-3"
              data-aos="flip-up"
            >
              <div
                className="card border-0 shadow-sm h-100 text-center p-4"
                style={{
                  borderRadius: "15px",
                  transition: "0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 30px rgba(0,0,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 0 0 rgba(0,0,0,0)";
                }}
              >
                <div
                  className="mb-3 mx-auto d-flex align-items-center justify-content-center"
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: "#e9f5ff",
                    fontSize: "24px",
                    color: "#007bff",
                  }}
                >
                  {item.icon}
                </div>

                <h5 className="fw-bold">{item.title}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}