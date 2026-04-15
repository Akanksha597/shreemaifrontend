"use client";
import styles from "../Styles/services.module.css";
import MobileDevelopment from "../Compoent/Mobileappdev/Mobiledev";
import Mobiledevprocess from "../Compoent/Mobileappdev/Mobdevprocess";
import Mobiletechnologyuse from "../Compoent/Mobileappdev/MobileTech";
import MobilewhatsIncluded from "../Compoent/Mobileappdev/MobilewhatsIncluded";


import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function MobileAppDevelopmentPage() {
  return (
    <>
    <div className={styles.container}>

      {/* HERO */}
      <section className={styles.hero}>
        <h1>Mobile App Development</h1>
        {/* <p>AFT – Enterprise Services</p> */}
      </section>
      

  

    </div>
   <MobileDevelopment />
   <MobilewhatsIncluded />
   <Mobiledevprocess />
   <Testimonials />
    {/* <Mobiletechnologyuse /> */}
    <Letstalk />
    </>
    
  );
}