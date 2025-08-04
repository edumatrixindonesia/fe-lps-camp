import React from "react";
import "./AlumniPtnLps.css";
import Slider from "react-slick";
import alumniPtn_1 from "../../../assets/Supercamp/alumni ptn/AKbar.webp";
import alumniPtn_2 from "../../../assets/Supercamp/alumni ptn/Adinaufal.webp";
import alumniPtn_3 from "../../../assets/Supercamp/alumni ptn/Aditya.webp";
import alumniPtn_4 from "../../../assets/Supercamp/alumni ptn/Adriel.webp";
import alumniPtn_5 from "../../../assets/Supercamp/alumni ptn/Aidan.webp";
import alumniPtn_6 from "../../../assets/Supercamp/alumni ptn/Airyn.webp";
import alumniPtn_7 from "../../../assets/Supercamp/alumni ptn/Akhdan.webp";
import alumniPtn_8 from "../../../assets/Supercamp/alumni ptn/Alifia.webp";
import alumniPtn_9 from "../../../assets/Supercamp/alumni ptn/Aliyaa.webp";
import alumniPtn_10 from "../../../assets/Supercamp/alumni ptn/Alya.webp";
import alumniPtn_11 from "../../../assets/Supercamp/alumni ptn/Alyaa.webp";
import alumniPtn_12 from "../../../assets/Supercamp/alumni ptn/Alyaaa.webp";
import alumniPtn_13 from "../../../assets/Supercamp/alumni ptn/Amanda.webp";
import alumniPtn_14 from "../../../assets/Supercamp/alumni ptn/Amira.webp";
import alumniPtn_15 from "../../../assets/Supercamp/alumni ptn/Andreas.webp";
import alumniPtn_16 from "../../../assets/Supercamp/alumni ptn/Aprilia.webp";
import alumniPtn_17 from "../../../assets/Supercamp/alumni ptn/Aqila.webp";
import alumniPtn_18 from "../../../assets/Supercamp/alumni ptn/Aqsha.webp";
import alumniPtn_19 from "../../../assets/Supercamp/alumni ptn/Arief.webp";
import alumniPtn_20 from "../../../assets/Supercamp/alumni ptn/Armadea.webp";
import alumniPtn_21 from "../../../assets/Supercamp/alumni ptn/Bintang.webp";
import alumniPtn_22 from "../../../assets/Supercamp/alumni ptn/Bramastya.webp";
import alumniPtn_23 from "../../../assets/Supercamp/alumni ptn/Briegittta.webp";
import alumniPtn_24 from "../../../assets/Supercamp/alumni ptn/Cheryl.webp";
import alumniPtn_25 from "../../../assets/Supercamp/alumni ptn/Chiara.webp";
import alumniPtn_26 from "../../../assets/Supercamp/alumni ptn/Damar.webp";
import alumniPtn_27 from "../../../assets/Supercamp/alumni ptn/Daniel.webp";
import alumniPtn_28 from "../../../assets/Supercamp/alumni ptn/Davina.webp";
import alumniPtn_29 from "../../../assets/Supercamp/alumni ptn/Delfin.webp";
import alumniPtn_30 from "../../../assets/Supercamp/alumni ptn/Devco.webp";
import alumniPtn_31 from "../../../assets/Supercamp/alumni ptn/Dicky.webp";
import alumniPtn_32 from "../../../assets/Supercamp/alumni ptn/Dimas.webp";
import alumniPtn_33 from "../../../assets/Supercamp/alumni ptn/Fadhian.webp";
import alumniPtn_34 from "../../../assets/Supercamp/alumni ptn/Fadli.webp";
import alumniPtn_35 from "../../../assets/Supercamp/alumni ptn/fahma.webp";
import alumniPtn_36 from "../../../assets/Supercamp/alumni ptn/Farros.webp";
import alumniPtn_37 from "../../../assets/Supercamp/alumni ptn/Fatad.webp";
import alumniPtn_38 from "../../../assets/Supercamp/alumni ptn/Fauzan.webp";
import alumniPtn_39 from "../../../assets/Supercamp/alumni ptn/Ferick.webp";
import alumniPtn_40 from "../../../assets/Supercamp/alumni ptn/Futtty.webp";
import alumniPtn_41 from "../../../assets/Supercamp/alumni ptn/Hafiz.webp";
import alumniPtn_42 from "../../../assets/Supercamp/alumni ptn/Hana.webp";
import alumniPtn_43 from "../../../assets/Supercamp/alumni ptn/Hani.webp";
import alumniPtn_44 from "../../../assets/Supercamp/alumni ptn/Hanifah.webp";
import alumniPtn_45 from "../../../assets/Supercamp/alumni ptn/Ilyasa.webp";
import alumniPtn_46 from "../../../assets/Supercamp/alumni ptn/Iren.webp";
import alumniPtn_47 from "../../../assets/Supercamp/alumni ptn/Irham.webp";

const AlumniPtnLps = () => {
  const settings = {
    dots: false,
    autoplay: false,
    // autoplaySpeed: 1500,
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
      <div className="parent-box-alumni-ptn-lps">
        <h1 className="title-alumni-ptn-lps">
          Jurusan Impian di PTN Favorit Lainnya
        </h1>
        <Slider {...settings}>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_1}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_2}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_3}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_4}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_5}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_6}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
        </Slider>
        <Slider {...settings}>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_7}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_8}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_9}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_10}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          {/* ==== */}
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_11}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_12}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_13}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
        </Slider>
        <Slider {...settings}>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_14}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_15}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_16}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_17}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_18}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_19}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
        </Slider>
        <Slider {...settings}>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_20}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          {/* ==== */}
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_21}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_22}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_23}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_24}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_25}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_26}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
        </Slider>

        {/* NEW 1*/}
        <Slider {...settings}>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_27}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          {/* ==== */}
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_28}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_29}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_30}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_31}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_32}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_33}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
        </Slider>

        {/* NEW 2*/}
        <Slider {...settings}>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_34}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          {/* ==== */}
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_35}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_36}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_37}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_38}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_39}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_40}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
        </Slider>

        {/* NEW 3*/}
        <Slider {...settings}>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_41}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          {/* ==== */}
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_42}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_43}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_44}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_45}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_46}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
          <div className="top-slider-fk-lps">
            <div className="slider">
              <img
                className="alumni-fk-lps"
                src={alumniPtn_47}
                alt="Les Privat Masuk PTN"
              />
            </div>
          </div>
        </Slider>
        <p className="bottom-teks-alumni-ptn">
          dan masih banyak lagi siswa lainnya yang telah Sukses Masuk
          Kedokteran & PTN Favorit ...
        </p>
      </div>
    </React.Fragment>
  );
};

export default AlumniPtnLps;
