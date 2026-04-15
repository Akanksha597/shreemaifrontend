"use client";
import styles from "../Styles/services.module.css";
import UIUXDesign from "../Compoent/UIuxDesign/UIUXDesign";
import Uiuxwhatincluded from "../Compoent/UIuxDesign/Uiuxwhatincluded";
import Uiuxprocess from "../Compoent/UIuxDesign/Uiuxprocess";


import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function UiUxPage() {
  return (
    <>
    <div className={styles.container}>

      {/* HERO */}
      <section className={styles.hero}>
        <h1>UI/UX Design</h1>
        {/* <p>AFT – Enterprise Services</p> */}
      </section>
      

  

    </div>
    <UIUXDesign />
   <Uiuxwhatincluded />
   <Uiuxprocess />
   <Testimonials />
    {/* <Technologyuse /> */}
    <Letstalk />
    </>
    
  );
}