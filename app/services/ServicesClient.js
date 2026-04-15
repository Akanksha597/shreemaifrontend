"use client";

import styles from "../Styles/services.module.css";
import Link from "next/link";
import servicesData from "../data/servicesData";

export default function ServicesClient() {
  return (
    <div className={styles.container}>
      
      {/* HERO */}
      <section className={styles.hero}>
        <h1> Services</h1>
     
      </section>

      <div className="container py-5">
        {servicesData.map((category, cIndex) => (
          <section key={cIndex}>
            
            <h2 className={styles.categoryTitle}>
              <i className={`bi ${category.icon}`}></i> {category.category}
            </h2>

            {category.services.map((service, index) => {
              const isReverse = index % 2 !== 0;

              return (
                <article className="row align-items-center mb-5" key={index}>
                  
                  {/* IMAGE */}
                  <div className={`col-md-6 ${isReverse ? "order-md-2" : ""}`}>
                    <div className={styles.imageWrapper}>
                      <img
                        src={
                          service.img ||
                          `/images/service${(index % 3) + 1}.jpg`
                        }
                        alt={`${service.title} service by Shreem AI`}
                        className="img-fluid"
                      />
                    </div>
                  </div>

                  {/* TEXT */}
                  <div className="col-md-6">
                    <div className={styles.content}>
                      <h3>{service.title}</h3>
                      <p>{service.desc}</p>

                      <Link
                        href={service.link || "/services"}
                        className={styles.btn}
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>

                </article>
              );
            })}
          </section>
        ))}
      </div>
    </div>
  );
}