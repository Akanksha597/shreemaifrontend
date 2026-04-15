"use client";
import styles from "../Styles/services.module.css";
import MotionGraphics from "../Compoent/MotionGraphics/MotionGraphics";
import MotionGraphicswhatsIncluded from "../Compoent/MotionGraphics/MotionGraphicswhati";
import MotionGraphicsprocess from "../Compoent/MotionGraphics/MotionGraphicsprocess";
import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function MotionGraphicsPage() {
  return (
    <>
      <div className={styles.container}>

        {/* HERO */}
        <section className={styles.hero}>
          <h1>Motion Graphics</h1>
          {/* <p>AFT – Enterprise Services</p> */}
        </section>
       </div>
        <MotionGraphics />
      <MotionGraphicswhatsIncluded />
      <MotionGraphicsprocess />
      <Testimonials />
      {/* <Mobiletechnologyuse /> */}
      <Letstalk />
    </>

  );
}