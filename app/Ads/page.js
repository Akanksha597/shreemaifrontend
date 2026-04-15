"use client";
import styles from "../Styles/services.module.css";
import Advertising from "../Compoent/Advertising/Advertising";
import AdvertisingwhatsIncluded from "../Compoent/Advertising/Advertisingwhaui";
import Advertisingprocess from "../Compoent/Advertising/Advertisingprocess";    
import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function AdsPage() {
  return (
    <>
      <div className={styles.container}>

        {/* HERO */}
        <section className={styles.hero}>
          <h1>Paid Advertising</h1>
          {/* <p>AFT – Enterprise Services</p> */}
        </section>
       </div>
      <Advertising />
      <AdvertisingwhatsIncluded />
      <Advertisingprocess />
      <Testimonials />
      {/* <Mobiletechnologyuse /> */}
      <Letstalk />
    </>

  );
}