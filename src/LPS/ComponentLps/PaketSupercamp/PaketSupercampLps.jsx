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
          <a
            className="img-paket-supercamp-lps"
            href="https://api.whatsapp.com/send?phone=6282258689993&text=Halo%20Kak%20Nia%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20daftar%20bimbel%20Supercamp%20UTBK%20SNBT%20Paket%20Mini%20Silver"
          >
            <img
              className="img-paket-supercamp-lps-images"
              src={paketSilverMini}
              alt="Bimbel Masuk PTN Terbaik"
            />
          </a>
          <a
            className="img-paket-supercamp-lps"
            href="https://api.whatsapp.com/send?phone=6281311778441&text=Halo%20Kak%20Alfi%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20daftar%20bimbel%20Supercamp%20UTBK%20SNBT%20Paket%20Silver"
          >
            <img
              className="img-paket-supercamp-lps-images"
              src={paketSilver}
              alt="Bimbel Masuk Kedokteran Terbaik"
            />
          </a>
          <a
            className="img-paket-supercamp-lps"
            href="https://api.whatsapp.com/send?phone=6282134093567&text=Halo%20Kak%20Lia%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20daftar%20bimbel%20Supercamp%20UTBK%20SNBT%20Paket%20Gold"
          >
            <img
              className="img-paket-supercamp-lps-images"
              src={paketGold}
              alt="Bimbel Masuk UTBK SNBT Terbaik"
            />
          </a>
          <a
            className="img-paket-supercamp-lps"
            href="https://api.whatsapp.com/send?phone=6282258689993&text=Halo%20Kak%20Nia%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20daftar%20bimbel%20Supercamp%20UTBK%20SNBT%20Paket%20Paltinum"
          >
            <img
              className="img-paket-supercamp-lps-images"
              src={paketPlatinum}
              alt="Bimbel Masuk UI Terbaik"
            />
          </a>
          <a
            className="img-paket-supercamp-lps"
            href="https://api.whatsapp.com/send?phone=6281311778441&text=Halo%20Kak%20Alfi%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20daftar%20bimbel%20Supercamp%20UTBK%20SNBT%20Paket%20Priority"
          >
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
