"use client";
import styles from "../Styles/services.module.css";
import DigitalProductDevelopment from "../Compoent/DigitalProductDevelopment/DigitalProductDevelopment";
import DigitalProductDevelopmentProcess from "../Compoent/DigitalProductDevelopment/Digitaldevprocess";
import DigitalwhatsIncluded from "../Compoent/DigitalProductDevelopment/DigitalwhatsIncluded";  


import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function DigitalProductDevelopmentpage() {
  return (
    <>
    <div className={styles.container}>

      {/* HERO */}
      <section className={styles.hero}>
        <h1>Digital Product Development</h1>
        {/* <p>AFT – Enterprise Services</p> */}
      </section>
      

  

    </div>
    <DigitalProductDevelopment />
        <DigitalwhatsIncluded />
    <DigitalProductDevelopmentProcess />

   <Testimonials />
    {/* <Mobiletechnologyuse /> */}
    <Letstalk />
    </>
    
  );
}