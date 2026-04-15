"use client";

import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function CareerBanner() {
  return (
    <div className="career-banner d-flex align-items-center">
      <Container>
        <Row className="align-items-center text-center text-lg-start">
          <Col lg={7} className="mb-4 mb-lg-0">
            <h1 className="banner-title">
              Shape the Future with Creativity & Intelligence
            </h1>
            <p className="banner-text">
              Join a team where design meets technology, ideas turn into impact,
              and your growth truly matters.
            </p>
          
          </Col>

      
        </Row>
      </Container>

   <style jsx>{`
  .career-banner {
    min-height: 50vh;
    background: url('/Assests/carrer1.png') no-repeat center center;
    background-size: cover;
    position: relative;
    color: #fff;
    padding: 60px 0;
  }

  /* Optional overlay for better text visibility */
  .career-banner::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.6);
    z-index: 1;
  }

  .career-banner > :global(.container) {
    position: relative;
    z-index: 2;
  }

  .banner-title {
    font-size: 2.5rem;
    font-weight: 700;
    line-height: 1.3;
  }

  .banner-title span {
    color: #00d4ff;
  }

  .banner-text {
    font-size: 1.1rem;
    margin-top: 15px;
    opacity: 0.9;
  }

  .banner-image img {
    max-width: 100%;
    animation: float 4s ease-in-out infinite;
  }

  @keyframes float {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
    100% { transform: translateY(0px); }
  }

  @media (max-width: 991px) {
    .banner-title {
      font-size: 2rem;
    }
  }

  @media (max-width: 576px) {
    .career-banner {
      text-align: center;
      padding: 40px 20px;
    }

    .banner-title {
      font-size: 1.6rem;
    }

    .banner-text {
      font-size: 0.95rem;
    }
  }
`}
</style>
    </div>
  );
}
