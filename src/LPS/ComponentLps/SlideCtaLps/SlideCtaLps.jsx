import React from "react";
import "./SlideCtaLps.css";
import Slider from "react-slick";
import cta_1 from "../../../assets/new/cta_les_privat_masuk_ptn.webp";
import cta_1_mob from "../../../assets/new/bimbel_privat_supercamp_kedokteran.webp";

const SlideCtaLps = () => {
  return (
    <React.Fragment>
      <div className="box-bg-slide-cta">
        <a
          href="https://api.whatsapp.com/send?phone=6282258689993&text=Kak%20Nia%2C%20saya%20ingin%20tahu%20mengenai%20Program%20Supercamp%2C%20Matrix.%20Bagaimana%20penjelasan%20detail%20programnya%3F`"
          className="top-slider-lps"
        >
          <div className="slider">
            <img
              className="cta-lps"
              src={cta_1}
              alt="Program Bimbel - Les Privat UTBK SNBT Kedokteran"
            />
          </div>
        </a>
        <a
          href="https://api.whatsapp.com/send?phone=6282258689993&text=Kak%20Nia%2C%20saya%20ingin%20tahu%20mengenai%20Program%20Supercamp%2C%20Matrix.%20Bagaimana%20penjelasan%20detail%20programnya%3F`"
          className="top-slider-lps-mob"
        >
          <div className="slider">
            <img
              className="cta-lps"
              src={cta_1_mob}
              alt="Program Bimbel - Les Privat UTBK SNBT Kedokteran"
            />
          </div>
        </a>
      </div>
    </React.Fragment>
  );
};

export default SlideCtaLps;
