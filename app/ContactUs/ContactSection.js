"use client";

import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import { toast } from "react-toastify";

export default function ContactSection() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    captcha: "",
  });

  const [loading, setLoading] = useState(false);

  // HANDLE CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // VALIDATION
  const validateForm = () => {
    const { name, phone, email, message, captcha } = formData;

    if (!name || !phone || !email || !message || !captcha) {
      toast.error("All fields are required");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Invalid email");
      return false;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      toast.error("Phone must be 10 digits");
      return false;
    }

    if (parseInt(captcha) !== 14) {
      toast.error("Wrong captcha answer");
      return false;
    }

    return true;
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);

      const res = await fetch("http://srv1524657.hstgr.cloud:5016/api/v1/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Message sent successfully ✅");

        setFormData({
          name: "",
          phone: "",
          email: "",
          message: "",
          captcha: "",
        });
      } else {
        toast.error(data.message || "Something went wrong");
      }

    } catch (error) {
      console.error(error);
      toast.error("Server error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="contact-section py-5 position-relative"
      style={{
        backgroundImage: "url('/Assests/Conatctus.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.6)",
        }}
      ></div>

      <div className="container position-relative">
        {/* Heading */}
        <div className="text-white mb-5 text-center" data-aos="fade-up">
          <h2 className="fw-bold display-6">
            Have an idea, project, or question in mind?
          </h2>
          <p className="text-light">
            We’re here to listen, collaborate, and deliver impactful solutions.
          </p>
        </div>

        <div
          className="card shadow-lg border-0 rounded-4 overflow-hidden"
          data-aos="zoom-in"
        >
          <div className="row g-0">
            {/* LEFT SIDE (UNCHANGED) */}
            <div
              className="col-lg-4 p-4 text-dark"
              style={{
                background: "linear-gradient(135deg, #f4b400, #ffcc33)",
              }}
            >
              <h5 className="mb-4 fw-bold">
                Hi there! We're always here to help 😊
              </h5>

              {[{
                icon: <FaPhoneAlt />, title: "Phone Number", value: "+91 8600164489",
              },{
                icon: <FaEnvelope />, title: "Email", value: "info@shreemai.com",
              },{
                icon: <FaMapMarkerAlt />, title: "Address", value: "Wakad, Pune - 411057",
              }].map((item, i) => (
                <div key={i} className="bg-white p-3 rounded-4 mb-3 d-flex align-items-center gap-3 contact-card">
                  <div className="icon">{item.icon}</div>
                  <div>
                    <strong>{item.title}</strong>
                    <div>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT SIDE */}
            <div className="col-lg-8 p-4 bg-white">
              <h4 className="mb-3 fw-bold">Write us a message...</h4>

              {/* ✅ FORM */}
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input name="name" value={formData.name} onChange={handleChange}
                      type="text" className="form-control rounded-pill input-field"
                      placeholder="Your Name" />
                  </div>

                  <div className="col-md-6">
                    <input name="phone" value={formData.phone} onChange={handleChange}
                      type="text" className="form-control rounded-pill input-field"
                      placeholder="Phone Number" />
                  </div>

                  <div className="col-md-6">
                    <input name="email" value={formData.email} onChange={handleChange}
                      type="email" className="form-control rounded-pill input-field"
                      placeholder="Email" />
                  </div>

                  <div className="col-md-2 d-flex align-items-center">
                    <div className="bg-dark text-white px-3 py-2 rounded-pill">
                      8 + 6 = ?
                    </div>
                  </div>

                  <div className="col-md-4">
                    <input name="captcha" value={formData.captcha} onChange={handleChange}
                      type="text" className="form-control rounded-pill input-field"
                      placeholder="Answer" />
                  </div>

                  <div className="col-12">
                    <textarea name="message" value={formData.message} onChange={handleChange}
                      className="form-control rounded-4 input-field"
                      rows="4" placeholder="Message"></textarea>
                  </div>

                  <div className="col-12 text-end">
                    <button type="submit" disabled={loading}
                      className="btn send-btn px-4 py-2 rounded-pill">
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                    <style jsx>{`
  .send-btn {
    background: linear-gradient(135deg, #f4b400, #ffcc33);
    border: none;
    color: #000;
    font-weight: 500;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }

  /* Hover effect */
  .send-btn:hover {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 10px 25px rgba(244, 180, 0, 0.5);
    color: #000;
  }

  /* Click effect */
  .send-btn:active {
    transform: scale(0.97);
  }

  /* Disabled */
  .send-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    box-shadow: none;
  }

  /* Shine animation */
  .send-btn::before {
    content: "";
    position: absolute;
    top: 0;
    left: -75%;
    width: 50%;
    height: 100%;
    background: rgba(255, 255, 255, 0.5);
    transform: skewX(-25deg);
    transition: 0.6s;
  }

  .send-btn:hover::before {
    left: 130%;
  }
`}</style>
                  </div>
                </div>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
