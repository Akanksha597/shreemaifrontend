"use client";

import React from "react";
import {
  FaCode,
  FaMobileAlt,
  FaBoxOpen,
  FaBrain,
  FaCloud,
  FaPencilRuler,
} from "react-icons/fa";

const services = [
  {
    title: "Website Development",
    desc: "At Shreem AI, our Website Development service focuses on building fast, secure, and scalable websites that deliver real business value.",
    icon: <FaCode />,
  },
  {
    title: "Mobile App Development",
    desc: "At Shreem AI, our Mobile Application Development service is focused on creating high-performance, user-friendly mobile apps that solve real business problems.",
    icon: <FaMobileAlt />,
  },
  {
    title: "Digital Product Development",
    desc: "At Shreem AI, our Digital Product Development service focuses on building scalable, user-centric digital products that deliver long-term business value.",
    icon: <FaBoxOpen />,
  },
  {
    title: "AI Solutions",
    desc: "At Shreem AI, our AI Solutions are designed to help businesses work smarter, faster, and more efficiently using practical artificial intelligence.",
    icon: <FaBrain />,
  },
  {
    title: "SaaS Product Development",
    desc: "At Shreem AI, our SaaS Product Development service focuses on building secure, scalable, and user-centric software solutions delivered through the cloud.",
    icon: <FaCloud />,
  },
  {
    title: "UI/UX Design",
    desc: "At Shreem AI, our UI/UX Design service focuses on creating digital experiences that are intuitive, visually appealing, and conversion-driven.",
    icon: <FaPencilRuler />,
  },
];



export default function ServicesSection() {
  return (
    <section className="services-section py-5">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="main-title">Explore Our Services</h2>
        </div>

        {/* Grid */}
        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="service-card p-4 h-100">

                <div className="icon-box mb-3">
                  {service.icon}
                </div>

                <h5>{service.title}</h5>
                <p>{service.desc}</p>

              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-end mt-4">
          <a href="/services" className="view-all">
            View All Services →
          </a>
        </div>

      </div>

      {/* Styles */}
      <style jsx>{`
        .services-section {
          background: linear-gradient(
            90deg,
            #fdfdca 0%,
            #fefce0 24.52%,
            #f9c60c 68.75%,
            #fefdf8 100%
          );
        }

        .main-title {
          font-size: 2.5rem;
          font-weight: bold;
          color: #222;
        }

        .service-card {
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }

        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .icon-box {
          font-size: 26px;
          color: #f9c60c;
          background: rgba(249, 198, 12, 0.15);
          width: 55px;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        h5 {
          font-weight: 600;
          color: #222;
        }

        p {
          font-size: 14px;
          color: #555;
        }

        .view-all {
          color: #000;
          font-weight: 600;
          text-decoration: none;
        }

        .view-all:hover {
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .main-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </section>
  );
}