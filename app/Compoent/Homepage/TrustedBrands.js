"use client";
import styles from "../../Styles/TrustedBrands.module.css";

export default function TrustedBrands() {
  return (
    <section className={styles.section}>
      <div className="container text-center">
        
        {/* Heading */}
        <h2 className={styles.heading}>
          Trusted by <span>25,000+</span> world-class brands <br />
          and organizations of all sizes
        </h2>

        {/* Logos */}
        <div className="row justify-content-center align-items-center mt-5">

          <div className="col-6 col-md-3 col-lg-2 mb-4">
            <img src="/Assests/clients/Axis.png" className={styles.logo} />
          </div>

          <div className="col-6 col-md-3 col-lg-2 mb-4">
            <img src="/Assests/clients/Hdfc.png" className={styles.logo} />
          </div>

          <div className="col-6 col-md-3 col-lg-2 mb-4">
            <img src="/Assests/clients/icici.png" className={styles.logo} />
          </div>

          <div className="col-6 col-md-3 col-lg-2 mb-4">
            <img src="/Assests/clients/paytm.png" className={styles.logo} />
          </div>

        
          {/* Highlighted Center Logo */}
          <div className="col-12 col-md-4 col-lg-3 mb-4">
             <div className="col-6 col-md-3 col-lg-2 mb-4">
            <img src="/Assests/clients/visa.png" className={styles.logo} />
          </div>

          </div>

          {/* <div className="col-6 col-md-3 col-lg-2 mb-4">
            <img src="/logos/nuvanta.png" className={styles.logo} />
          </div>

          <div className="col-6 col-md-3 col-lg-2 mb-4">
            <img src="/logos/brightbox.png" className={styles.logo} />
          </div> */}

        </div>
      </div>
    </section>
  );
}