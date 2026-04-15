"use client";

import React, { useEffect, useState } from "react";
import {
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";

export default function CurrentOpenings() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    mobile: "",
    message: "",
    resume: null,
  });

  const [errors, setErrors] = useState({});

  // 🔥 Fetch Jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://srv1524657.hstgr.cloud:5016/api/v1/jobs");
        const result = await res.json();
        setJobs(Array.isArray(result.data) ? result.data : [result.data]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // 🔥 Open Modal
  const handleApply = (job) => {
    setSelectedJob(job);
    setShowModal(true);
  };

  // 🔥 Input Handler
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "resume") {
      const file = files[0];

      if (file && file.type !== "application/pdf") {
        setErrors({ ...errors, resume: "Only PDF allowed" });
        return;
      }

      setFormData({ ...formData, resume: file });
      setErrors({ ...errors, resume: "" });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // 🔥 Validation
  const validateForm = () => {
    let newErrors = {};

    if (!formData.full_name) newErrors.full_name = "Name required";

    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = "Valid email required";

    if (!formData.mobile.match(/^[0-9]{10}$/))
      newErrors.mobile = "Enter 10 digit number";

    if (!formData.resume) newErrors.resume = "Resume required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔥 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoadingSubmit(true);

    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => {
      if (val) data.append(key, val);
    });
    data.append("jobId", selectedJob._id);

    try {
      const res = await fetch("http://srv1524657.hstgr.cloud:5016/api/v1/applications", {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (result.success) {
        setShowModal(false);
        setShowSuccess(true);

        setFormData({
          full_name: "",
          email: "",
          mobile: "",
          message: "",
          resume: null,
        });
      }
    } catch (err) {
      console.error(err);
    }

    setLoadingSubmit(false);
  };

  return (
    <>
      {/* JOBS */}
      <section className="openings-section py-5">
        <div className="container">
          <h2 className="text-center mb-4">Current Openings</h2>

          {loading && <p className="text-center">Loading...</p>}

          <div className="row">
            {jobs.map((job) => (
              <div className="col-md-4" key={job._id}>
                <div className="job-card p-4 mb-4">
                  <span className="badge">{job.category}</span>

                  <h5>{job.title}</h5>

                  <p><FaMapMarkerAlt /> {job.location}</p>
                  <p><FaClock /> {job.experience}</p>

                  <button
                    className="apply-btn"
                    onClick={() => handleApply(job)}
                  >
                    Apply Now <FaArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowModal(false)}>
              ✕
            </button>

            <h4>Apply for {selectedJob?.title}</h4>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="full_name"
                placeholder="Full Name"
                value={formData.full_name}
                onChange={handleChange}
              />
              {errors.full_name && <small className="error">{errors.full_name}</small>}

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <small className="error">{errors.email}</small>}

              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
              />
              {errors.mobile && <small className="error">{errors.mobile}</small>}

              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
              />

              <input
                type="file"
                name="resume"
                accept=".pdf"
                onChange={handleChange}
              />
              {errors.resume && <small className="error">{errors.resume}</small>}

              {/* Resume Preview */}
              {formData.resume && (
                <p className="preview">📄 {formData.resume.name}</p>
              )}

              <div className="btn-group">
                <button type="submit" className="submit-btn" disabled={loadingSubmit}>
                  {loadingSubmit ? "Submitting..." : "Submit"}
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="success-popup">
          <div className="success-box">
            <h3>🎉 Success!</h3>
            <p>Application submitted successfully</p>
            <button onClick={() => setShowSuccess(false)}>OK</button>
          </div>
        </div>
      )}

      {/* STYLES */}
      <style jsx>{`
        .openings-section {
          background: linear-gradient(135deg,#f5f7fa,#e4ecf7);
        }

        .job-card {
          background: white;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          position: relative;
          transition: 0.3s;
        }

        .job-card:hover {
          transform: translateY(-8px);
        }

        .badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: #6610f2;
          color: white;
          padding: 5px 10px;
          border-radius: 15px;
        }

        .apply-btn {
          background: linear-gradient(90deg,#007bff,#6610f2);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 20px;
          margin-top: 10px;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 99999;
        }

        .modal-box {
          background: white;
          padding: 25px;
          border-radius: 15px;
          width: 400px;
          max-width: 90%;
          position: relative;
          animation: popup 0.3s ease;
        }

        .close-btn {
          position: absolute;
          top: 10px;
          right: 15px;
          border: none;
          background: none;
          font-size: 18px;
          cursor: pointer;
        }

        input, textarea {
          width: 100%;
          margin: 10px 0;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ccc;
        }

        .btn-group {
          display: flex;
          gap: 10px;
        }

        .submit-btn {
          flex: 1;
          background: linear-gradient(90deg,#007bff,#6610f2);
          color: white;
          border-radius: 25px;
          padding: 10px 25px;
          border: none;
        }

        .cancel-btn {
          flex: 1;
          border: 2px solid #ff4d4f;
          color: #ff4d4f;
          border-radius: 25px;
        }

        .error {
          color: red;
          font-size: 12px;
        }

        .preview {
          font-size: 14px;
          color: #007bff;
        }

      .success-popup {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.65);
    backdrop-filter: blur(6px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 999999;
    padding: 15px;
  }

  .success-box {
    background: linear-gradient(135deg, #ffffff, #f8f9ff);
    padding: 35px 25px;
    border-radius: 20px;
    text-align: center;
    width: 100%;
    max-width: 380px;
    box-shadow: 0 15px 40px rgba(0,0,0,0.2);
    animation: popupZoom 0.4s ease;
    position: relative;
  }

  .success-icon {
    font-size: 50px;
    margin-bottom: 10px;
    animation: bounce 0.6s ease;
  }

  .success-box h3 {
    font-weight: 700;
    margin-bottom: 8px;
    color: #28a745;
  }

  .success-box p {
    font-size: 15px;
    color: #555;
    margin-bottom: 20px;
  }

  .success-box button {
    background: linear-gradient(90deg,#28a745,#20c997);
    color: white;
    border: none;
    padding: 10px 25px;
    border-radius: 25px;
    font-weight: 600;
    transition: 0.3s;
  }

  .success-box button:hover {
    transform: scale(1.05);
    box-shadow: 0 5px 15px rgba(40,167,69,0.4);
  }

  /* Animations */
  @keyframes popupZoom {
    from {
      transform: scale(0.7);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes bounce {
    0% { transform: scale(0.5); opacity: 0; }
    60% { transform: scale(1.2); }
    100% { transform: scale(1); opacity: 1; }
  }

  /* Responsive */
  @media (max-width: 480px) {
    .success-box {
      padding: 25px 15px;
    }

    .success-icon {
      font-size: 40px;
    }

    .success-box h3 {
      font-size: 18px;
    }

    .success-box p {
      font-size: 14px;
    }
  }
      `}</style>
    </>
  );
}