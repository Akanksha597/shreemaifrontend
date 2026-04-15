"use client";
import styles from "../Styles/services.module.css";
import SassDevelopment from "../Compoent/SaaSProductDevelopment/SaaSProductDevelopment";
import SasswhatsIncluded from "../Compoent/SaaSProductDevelopment/Sasswhatincluded";
import Sassdevprocess from "../Compoent/SaaSProductDevelopment/Sassdevprocess";


import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function SaaSProductDevelopmentPage() {
  return (
    <>
    <div className={styles.container}>

      {/* HERO */}
      <section className={styles.hero}>
        <h1>SaaS Product Development</h1>
        {/* <p>AFT – Enterprise Services</p> */}
      </section>
      

  

    </div>
   <SassDevelopment />
   <SasswhatsIncluded />
   <Sassdevprocess />
   <Testimonials />

    <Letstalk />
    </>
    
  );
}