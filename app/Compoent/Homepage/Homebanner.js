"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const AnimatedBanner = () => {
  const canvasRef = useRef(null);
  const [banners, setBanners] = useState([]);

  // ✅ Fetch banners
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/banners`
        );
        const result = await res.json();

        const data = result?.data || [];

        const formatted = data.flatMap((item) =>
          (item.banners || []).map((b) => ({
            imageUrl: b.imageUrl,
            heroTitle:
              item.heroTitle ||
              "80% of top-performing brands already integrate AI in their digital strategy.",
          }))
        );

        setBanners(formatted);
      } catch (err) {
        console.error(err);
      }
    };

    fetchBanners();
  }, []);

  // ✅ Bubble Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };

    class Bubble {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 4 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.alpha = Math.random() * 0.3 + 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (
          this.x < -50 ||
          this.x > canvas.width + 50 ||
          this.y < -50 ||
          this.y > canvas.height + 50
        ) {
          this.reset();
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${this.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "white";
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < 100; i++) {
        particles.push(new Bubble());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    init();
    animate();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <section className="banner-section">
      <Carousel
        fade
        interval={4000}
        controls={false}
        indicators={true}
      >
        {banners.map((banner, index) => (
          <Carousel.Item key={index}>
            <div className="banner-wrapper">
              <Image
                src={banner.imageUrl}
                alt="banner"
                fill
                priority
                className="banner-img"
              />

              {/* Overlay */}
              <div className="overlay" />

              {/* Title */}
              <div className="banner-title">
                <span className="highlight">80%</span> of top-performing brands
                already integrate AI in their digital strategy.
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>

      {/* Canvas */}
      <canvas ref={canvasRef} className="canvas" />

      {/* ✅ Styles */}
      <style jsx global>{`
  /* REMOVE BOOTSTRAP GAP */
  .container,
  .container-fluid {
   
    
  }

  body {
    margin: 0;
    padding: 0;
    overflow-x: hidden;
  }

  .banner-section {
    width: 100%;
    height: 80vh;
    position: relative;
    overflow: hidden;
  }

  .carousel,
  .carousel-inner,
  .carousel-item {
    height: 100%;
  }

  .banner-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
  }

  .banner-img {
    object-fit: cover;
  }

  /* OVERLAY */
  .overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to right,
      rgba(0, 0, 0, 0.75) 0%,
      rgba(0, 0, 0, 0.5) 40%,
      transparent 100%
    );
    z-index: 1;
  }

  /* TEXT */
  .banner-title {
    position: absolute;
    top: 50%;
    left: 8%;
    transform: translateY(-50%);
    z-index: 5;

    color: #fff;
    font-weight: 700;
    font-size: clamp(1.2rem, 2.5vw, 2rem); /* 🔥 responsive */
    max-width: 700px;
    line-height: 1.4;

    padding: 25px 30px;
    border-radius: 16px;

    background: rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(14px);

    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);

    opacity: 0;
    animation: fadeUp 1s ease forwards;
  }

  .highlight {
    color: #00eaff;
    text-shadow: 0 0 15px rgba(0, 234, 255, 0.9);
  }

  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(40px);
    }
    to {
      opacity: 1;
      transform: translateY(-50%);
    }
  }

  .canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 3;
  }

  /* ================= MOBILE FIX ================= */

  @media (max-width: 768px) {
    .banner-section {
      height: 65vh; /* 🔥 reduce height */
    }

    .banner-title {
      left: 5%;
      right: 5%;
      max-width: 100%;

      font-size: 1.2rem;
      padding: 15px 18px;

      line-height: 1.5;
    }
  }

  @media (max-width: 480px) {
    .banner-section {
      height: 40vh;
    }

    .banner-title {
      top: 45%;
      font-size: 1rem;
      padding: 12px 14px;
    }

    .highlight {
      font-size: 1.2rem;
    }
  }
`}</style>
    </section>
  );
};

export default AnimatedBanner;