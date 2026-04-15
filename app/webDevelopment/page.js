"use client";
import styles from "../Styles/services.module.css";
import WebDevelopment from "../Compoent/Development/Development";
import WhatsIncluded from "../Compoent/Development/WhatsIncluded";
import Devprocess from "../Compoent/Development/Devprocess";
import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";
import Technologyuse from "../Compoent/Development/Technologyuse";

export default function WebDevelopmentPage() {
  return (
    <>
    <div className={styles.container}>

      {/* HERO */}
      <section className={styles.hero}>
        <h1>web Development</h1>
        {/* <p>AFT – Enterprise Services</p> */}
      </section>
      

  

    </div>
   <WebDevelopment />
   <WhatsIncluded />
   <Devprocess />
   <Testimonials />
    {/* <Technologyuse /> */}
    <Letstalk />
    </>
    
  );
}