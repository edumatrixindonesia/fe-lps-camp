import paketGold from "../../../assets/Supercamp/pricelist/supercamp_gold.webp";
import paketSilverMini from "../../../assets/Supercamp/pricelist/supercamp_minisilver.webp";
import paketPlatinum from "../../../assets/Supercamp/pricelist/supercamp_platinum.webp";
import paketPriority from "../../../assets/Supercamp/pricelist/supercamp_priority.webp";
import paketSilver from "../../../assets/Supercamp/pricelist/supercamp_silver.webp";
import "./PaketSupercampLps.css";

import React from "react";
import "swiper/css";
import "swiper/css/effect-cards";

const PaketSupercampLps = () => {
  return (
    <React.Fragment>
      <div className="super-parent-paket-belajar-supercamp-lps">
        <h1 className="title-paket-belajar-supercamp-lps">
          PAKET BELAJAR SUPERCAMP
        </h1>
        <div className="box-paket-belajar-supercamp-lps">
          <a className="img-paket-supercamp-lps" href="tel:+6282258689993">
            <img
              className="img-paket-supercamp-lps-images"
              src={paketSilverMini}
              alt="Bimbel Masuk PTN Terbaik"
            />
          </a>
          <a className="img-paket-supercamp-lps" href="tel:+6281311778441">
            <img
              className="img-paket-supercamp-lps-images"
              src={paketSilver}
              alt="Bimbel Masuk Kedokteran Terbaik"
            />
          </a>
          <a className="img-paket-supercamp-lps" href="tel:+6282134093567">
            <img
              className="img-paket-supercamp-lps-images"
              src={paketGold}
              alt="Bimbel Masuk UTBK SNBT Terbaik"
            />
          </a>
          <a className="img-paket-supercamp-lps" href="tel:+6285887562039">
            <img
              className="img-paket-supercamp-lps-images"
              src={paketPlatinum}
              alt="Bimbel Masuk UI Terbaik"
            />
          </a>
          <a className="img-paket-supercamp-lps" href="tel:+6285887562039">
            <img
              className="img-paket-supercamp-lps-images"
              src={paketPriority}
              alt="Bimbel Masuk UGM Terbaik"
            />
          </a>
        </div>
      </div>
    </React.Fragment>
  );
};

export default PaketSupercampLps;
