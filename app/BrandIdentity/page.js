"use client";
import styles from "../Styles/services.module.css";
import BrandIdentity from "../Compoent/BrandIdentity/BrandIdentity";
import BrandIdentitywhatsIncluded from "../Compoent/BrandIdentity/BrandIdentitywhati";
import BrandIdentityprocess from "../Compoent/BrandIdentity/BrandIdentityprocess";
import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function BrandIdentityDesignPage() {
  return (
    <>
      <div className={styles.container}>

        {/* HERO */}
        <section className={styles.hero}>
          <h1>Brand Identity Design</h1>
          {/* <p>AFT – Enterprise Services</p> */}
        </section>
       </div>
      <BrandIdentity />
      <BrandIdentitywhatsIncluded />
      <BrandIdentityprocess />
      <Testimonials />
      {/* <Mobiletechnologyuse /> */}
      <Letstalk />
    </>

  );
}