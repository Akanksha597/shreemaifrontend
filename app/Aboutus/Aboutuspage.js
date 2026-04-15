"use client";

import styles from "../Styles/services.module.css";
import Companyinfo from "../Compoent/Aboutus/Companyinfo";
import WhatWeDo from "../Compoent/Aboutus/WhatWeDo";
import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";
import VisionSection from "../Compoent/Aboutus/visionmission";
import WhyChooseUs from "../Compoent/Aboutus/Whychoosus";
import FAQSection from "../Compoent/Homepage/Faq";

export default function Aboutuspage() {
  return (
    <>
      <div className={styles.container}>
        {/* ✅ H1 (SEO IMPORTANT) */}
        <section className={styles.hero}>
          <h1>About</h1>
         
        </section>
      </div>

      <Companyinfo />
      <VisionSection />
      <WhatWeDo />
      <WhyChooseUs />
      <Testimonials />
      <FAQSection />
      <Letstalk />
    </>
  );
}