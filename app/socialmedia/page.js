"use client";
import styles from "../Styles/services.module.css";
import SocialMediaManagement from "../Compoent/SocialmediaManagement/Socialmediam";
import SocialmediawhatsIncluded from "../Compoent/SocialmediaManagement/Socialmediawhati";  
import Socialmediaprocess from "../Compoent/SocialmediaManagement/Socialmediaprocess";
import Testimonials from "../Compoent/Homepage/Testrominal";
import Letstalk from "../Compoent/Homepage/Letstalk";


export default function SocialMediaPage() {
  return (
    <>
      <div className={styles.container}>

        {/* HERO */}
        <section className={styles.hero}>
          <h1>Social Media Management</h1>
          {/* <p>AFT – Enterprise Services</p> */}s
        </section>
       </div>
        <SocialMediaManagement />   
        <SocialmediawhatsIncluded />
        <Socialmediaprocess />
      <Testimonials />
      {/* <Mobiletechnologyuse /> */}
      <Letstalk />
    </>

  );
}