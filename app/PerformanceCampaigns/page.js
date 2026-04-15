"use client";
import styles from "../Styles/services.module.css";
import PerformanceCampaigns from "../Compoent/PerformanceCampaigns/PerformanceCampaigns";
import PerformanceCampaignswhatsIncluded from "../Compoent/PerformanceCampaigns/PerformanceCampaignswhati";
import PerformanceCampaignsprocess from "../Compoent/PerformanceCampaigns/PerformanceCampaignsprocess"; 


import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function SaaSProductDevelopmentPage() {
  return (
    <>
    <div className={styles.container}>

      {/* HERO */}
      <section className={styles.hero}>
        <h1>Performance Campaigns</h1>
        {/* <p>AFT – Enterprise Services</p> */}
      </section>
      

  

    </div>
    <PerformanceCampaigns /> 
    <PerformanceCampaignswhatsIncluded />
    <PerformanceCampaignsprocess />
   <Testimonials />

    <Letstalk />
    </>
    
  );
}