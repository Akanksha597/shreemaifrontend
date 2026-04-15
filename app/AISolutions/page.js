"use client";
import styles from "../Styles/services.module.css";
import AiSolution from "../Compoent/AISolutions/AISolutionsdev";
import AiProcess from "../Compoent/AISolutions/AiProcess";
import AiwhatsIncluded from "../Compoent/AISolutions/AisoultionWhatsinclude";
import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function AisolutionPage() {
  return (
    <>
      <div className={styles.container}>

        {/* HERO */}
        <section className={styles.hero}>
          <h1>AI Solutions</h1>
          {/* <p>AFT – Enterprise Services</p> */}
        </section>
       </div>
      <AiSolution />
      <AiwhatsIncluded />
      <AiProcess />
      <Testimonials />
      {/* <Mobiletechnologyuse /> */}
      <Letstalk />
    </>

  );
}