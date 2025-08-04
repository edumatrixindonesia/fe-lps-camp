import React from "react";
import "./AlumniKedokteranLps.css";
import alumni_1 from "../../../assets/Supercamp/alumni kedokteran/Amodya.webp";
import alumni_2 from "../../../assets/Supercamp/alumni kedokteran/Aprilia.webp";
import alumni_3 from "../../../assets/Supercamp/alumni kedokteran/Iren.webp";
import alumni_4 from "../../../assets/Supercamp/alumni kedokteran/Lyli.webp";
import alumni_5 from "../../../assets/Supercamp/alumni kedokteran/Maryam.webp";
import alumni_6 from "../../../assets/Supercamp/alumni kedokteran/Muthia.webp";
import alumni_7 from "../../../assets/Supercamp/alumni kedokteran/Nabila.webp";
import alumni_8 from "../../../assets/Supercamp/alumni kedokteran/Nadila.webp";
import alumni_9 from "../../../assets/Supercamp/alumni kedokteran/Nadya.webp";
import alumni_10 from "../../../assets/Supercamp/alumni kedokteran/Naufal.webp";
import alumni_11 from "../../../assets/Supercamp/alumni kedokteran/Nisrina.webp";
import alumni_12 from "../../../assets/Supercamp/alumni kedokteran/Qonita.webp";
import alumni_13 from "../../../assets/Supercamp/alumni kedokteran/Raida.webp";
import alumni_14 from "../../../assets/Supercamp/alumni kedokteran/Riqqah.webp";
import alumni_15 from "../../../assets/Supercamp/alumni kedokteran/Rizky.webp";
import alumni_16 from "../../../assets/Supercamp/alumni kedokteran/Rusy.webp";
import alumni_17 from "../../../assets/Supercamp/alumni kedokteran/Salma.webp";
import alumni_18 from "../../../assets/Supercamp/alumni kedokteran/Sausan.webp";
import alumni_19 from "../../../assets/Supercamp/alumni kedokteran/Syaugi.webp";
import alumni_20 from "../../../assets/Supercamp/alumni kedokteran/aLYA.webp";
import alumni_21 from "../../../assets/Supercamp/alumni kedokteran/anisa.webp";
import alumni_22 from "../../../assets/Supercamp/alumni kedokteran/cHAU.webp";
import alumni_23 from "../../../assets/Supercamp/alumni kedokteran/kANIA.webp";
import alumni_24 from "../../../assets/Supercamp/alumni kedokteran/mariska.webp";
import alumni_25 from "../../../assets/Supercamp/alumni kedokteran/rASAGAMA.webp";
import alumni_26 from "../../../assets/Supercamp/alumni kedokteran/vasya.webp";
import Slider from "react-slick";

const AlumniKedokteranLps = () => {
  const settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 1500,
    infinite: true,
    speed: 500,
    slidesToShow: 7, // Default untuk layar besar
    slidesToScroll: 1,
    arrows: true,
    className: "button-slider",
    responsive: [
      {
        // Untuk perangkat dengan lebar layar 1024px atau lebih besar (desktop)
        breakpoint: 1024,
        settings: {
          slidesToShow: 7, // Tampilkan 5 slide untuk desktop kecil dan tablet
          slidesToScroll: 1,
          arrows: true,
        },
      },
      {
        // Untuk perangkat dengan lebar layar 768px atau lebih kecil (tablet dan ponsel)
        breakpoint: 768,
        settings: {
          slidesToShow: 3, // Tampilkan 3 slide untuk layar tablet
          slidesToScroll: 1,
          arrows: false, // Menonaktifkan panah pada tablet dan ponsel
        },
      },
      {
        // Untuk perangkat dengan lebar layar 480px atau lebih kecil (ponsel)
        breakpoint: 480,
        settings: {
          slidesToShow: 3, // Tampilkan 1 slide untuk ponsel
          slidesToScroll: 1,
          arrows: false, // Menonaktifkan panah pada ponsel
        },
      },
    ],
  };
  return (
    <React.Fragment>
      <div className="parent-box-alumni-fk-lps">
        <h1 className="title-alumni-kedokteran-lps">
          Pendidikan Dokter di Kampus Favorit
        </h1>
        <Slider {...settings}>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_1}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_2}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_3}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_4}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_5}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_6}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_7}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_8}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_9}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_10}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          {/* ==== */}
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_11}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_12}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_13}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_14}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_15}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_16}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_17}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_18}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_19}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_20}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          {/* ==== */}
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_21}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_22}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_23}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_24}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_25}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumni_26}
                alt="Bimbel Les Privat dan Supercamp UTBK SNBT Persiapan Masuk Kedokteran"
              />
            </div>
          </div>
        </Slider>
      </div>
    </React.Fragment>
  );
};

export default AlumniKedokteranLps;
