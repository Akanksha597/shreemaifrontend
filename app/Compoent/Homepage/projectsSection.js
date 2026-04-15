"use client";
import styles from "../../Styles/projectsSection.module.css";

const projects = [
  {
    title: "E-Commerce Platform with Payment Integration",
    category: "E-COMMERCE",
    img: "/Assests/projectoverview/ecom.png",
    // desc: "Full-featured online store with cart, secure payments, and admin dashboard.",
  },
  {
    title: "Real Estate Property Listing System",
    category: "REAL ESTATE",
    img: "/Assests/projectoverview/reales.png",
    // desc: "Advanced property search, filters, maps integration, and agent management.",
  },
  {
    title: "Modern Blogging Platform",
    category: "BLOG PLATFORM",
    img: "/Assests/projectoverview/blog.png",
    // desc: "SEO-friendly blog with CMS, categories, comments, and rich editor.",
  },
 
  {
    title: "Smart Calendar & Scheduling System",
    category: "CALENDAR APP",
    img: "/Assests/projectoverview/calender.png",
    // desc: "Event scheduling, reminders, notifications, and team collaboration.",
  },
  {
    title: "Insurance Management Dashboard",
    category: "INSURANCE",
    img: "/Assests/projectoverview/insucersdashbord.png",
    // desc: "Policy tracking, claims management, and secure customer portal.",
  },
  
];

export default function ProjectsSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.subTitle}>FEATURED PROJECT</p>
        <h2 className={styles.title}>
          Showcasing Successful Technology <br /> Projects Worldwide
        </h2>

        <div className={styles.grid}>
          {projects.map((item, index) => (
            <div key={index} className={styles.card}>
              <img src={item.img} alt={item.title} />

              <div className={styles.overlay}>
                <span className={styles.category}>{item.category}</span>
                <h3>{item.title}</h3>
                

                {/* <button className={styles.btn}>LEARN MORE</button> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}