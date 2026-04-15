"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from "next/link";
import {
  Menu, X, ChevronDown,
  Lightbulb, TabletSmartphone, Users, Cloud, BrainCircuit, ShieldCheck
} from 'lucide-react';
import styles from '../../Styles/Hero.module.css';

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isDesktopDropdown, setIsDesktopDropdown] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : 'unset';
  }, [isMobileOpen]);
  const services = [
    {
      category: "Development",
      items: [
        { title: "Website Development", link: "/webDevelopment", icon: <TabletSmartphone size={22} color="#a855f7" /> },
        { title: "Mobile App Development", link: "/MobileApp", icon: <Users size={22} color="#3b82f6" /> },
        { title: "Digital Products", link: "/DigitalProduct", icon: <Cloud size={22} color="#06b6d4" /> },
        { title: "AI Solutions", link: "/AISolutions", icon: <BrainCircuit size={22} color="#ec4899" /> },
        { title: "SaaS Products", link: "/SaaSProduct", icon: <ShieldCheck size={22} color="#3b82f6" /> },
      ],
    },
    {
      category: "Design & Marketing",
      items: [
        { title: "UI/UX Design", link: "/UIuxDesign", icon: <Lightbulb size={22} color="#facc15" /> },
        { title: "Brand Identity", link: "/BrandIdentity", icon: <TabletSmartphone size={22} color="#a855f7" /> },
        { title: "Graphic Design", link: "/GraphicsDesign", icon: <Users size={22} color="#3b82f6" /> },
        { title: "Motion Graphics", link: "/MotionGraphics", icon: <Cloud size={22} color="#06b6d4" /> },
        { title: "SEO", link: "/Seo", icon: <BrainCircuit size={22} color="#ec4899" /> },
        { title: " Ads", link: "/Ads", icon: <ShieldCheck size={22} color="#3b82f6" /> },
        { title: "Social Media", link: "/socialmedia", icon: <Users size={22} color="#3b82f6" /> },
        { title: "Performance Campaigns", link: "/PerformanceCampaigns", icon: <Users size={22} color="#3b82f6" /> },

      ],
    },
  ];
  return (
    <>
      <nav className={styles.navContainer}>
        <div className="container d-flex justify-content-between align-items-center h-100">
          <a href="/" >
            <img src="/Assests/companylogo.png" alt="Company Logo" className={styles.logo} />
          </a>

          {/* Desktop Nav */}
          <div className="d-none d-lg-flex align-items-center gap-4">
            <div
              className="position-relative py-4"
              onMouseEnter={() => setIsDesktopDropdown(true)}
              onMouseLeave={() => setIsDesktopDropdown(false)}
            >
              <Link href="/services" className={styles.navLink}>
                Our Services
              </Link>

              <AnimatePresence>
                {isDesktopDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={styles.megaMenu}
                  >
                    <div className={styles.megaLeft}>
                      <h2 className="fw-bold fs-1">Delivering Digital Velocity</h2>
                    </div>
                    <div className={styles.megaRight}>
                      <div className="row g-3">
                        {services.map((category, i) => (
                          <div key={i} className="col-6">
                            <h6 className="fw-bold mb-3">{category.category}</h6>

                            {category.items.map((item, j) => (
                              <Link key={j} href={item.link} className={styles.serviceItem}>
                                {item.icon} <span>{item.title}</span>
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <a href="/Career" className={styles.navLink}>Career</a>
            <a href="/Aboutus" className={styles.navLink}>About Us</a>
          </div>

          <div className="d-flex align-items-center gap-3">
            <Link href="/ContactUs">
              <button className={`${styles.contactBtn} d-none d-md-block`}>Contact us →</button>
            </Link>

            {/* Standard Menu Burger (Only shows when closed) */}
            {!isMobileOpen && (
              <button className={styles.mobileToggle} onClick={() => setIsMobileOpen(true)}>
                <Menu size={35} color="white" />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className={styles.mobileOverlay}
          >
            {/* Close Button at the Top of the Overlay */}
            <div className="d-flex justify-content-end w-100 mb-4">
              <button
                className={styles.closeBtn}
                onClick={() => setIsMobileOpen(false)}
              >
                <X size={40} color="white" />
              </button>
            </div>

            <div className="w-100">
              <button
                className={styles.mobileLink}
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              >
                Our Services
                <ChevronDown
                  size={24}
                  style={{
                    transform: mobileServicesOpen ? "rotate(180deg)" : "none",
                    transition: "0.3s",
                  }}
                />
              </button>

              <AnimatePresence>
                {mobileServicesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className={styles.mobileSubMenu}
                    style={{ overflow: "hidden" }}
                  >
                    {/* 🔥 VIEW ALL LINK */}
                    <Link
                      href="/services"
                      className={styles.mobileSubItem}
                      onClick={() => setIsMobileOpen(false)}
                    >
                      👉 View All Services
                    </Link>

                    {services.map((category, i) => (
                      <div key={i}>
                        <h6 className="text-white mt-3">{category.category}</h6>

                        {category.items.map((item, j) => (
                          <Link
                            key={j}
                            href={item.link}
                            className={styles.mobileSubItem}
                            onClick={() => setIsMobileOpen(false)}
                          >
                            {item.icon} {item.title}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a href="/Career" className={styles.mobileLink} onClick={() => setIsMobileOpen(false)}>Career</a>
            <a href="/Aboutus" className={styles.mobileLink} onClick={() => setIsMobileOpen(false)}>About Us</a>
             <a href="/ContactUs" className={styles.mobileLink} onClick={() => setIsMobileOpen(false)}>Contact us</a>
           

           
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;