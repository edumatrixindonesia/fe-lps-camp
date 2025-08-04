import React from "react";
import "./GalleryLps.css";
import Gallery1 from "../../../assets/Supercamp/gallery/gallery_1.webp";
import Gallery2 from "../../../assets/Supercamp/gallery/gallery_2.webp";
import Gallery3 from "../../../assets/Supercamp/gallery/gallery_3.webp";
import Gallery4 from "../../../assets/Supercamp/gallery/gallery_4.webp";
import Gallery5 from "../../../assets/Supercamp/gallery/gallery_5.webp";
import Gallery6 from "../../../assets/Supercamp/gallery/gallery_6.webp";
import Slider from "react-slick";

const GalleryLps = () => {
  const settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 3000,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    className: "button-slider",
  };
  return (
    <React.Fragment>
      <h1 className="title-gallery-kegiatan-lps">Gallery Kegiatan</h1>
      <div className="slider-top-lps" style={{ background: "" }}>
        <Slider {...settings}>
          <div className="top-slider-lps">
            <div className="slider">
              <img className="gallery-kegiatan-lps" src={Gallery1} alt="Program Bimbel Masuk PTN - Les Privat SBMPTN" />
            </div>
          </div>
          <div className="top-slider-lps">
            <div className="slider">
              <img className="gallery-kegiatan-lps" src={Gallery2} alt="Program Bimbel Masuk PTN - Les Privat SBMPTN" />
            </div>
          </div>
          <div className="top-slider-lps">
            <div className="slider">
              <img className="gallery-kegiatan-lps" src={Gallery3} alt="Program Bimbel Masuk PTN - Les Privat SBMPTN" />
            </div>
          </div>
          <div className="top-slider-lps">
            <div className="slider">
              <img className="gallery-kegiatan-lps" src={Gallery4} alt="Program Bimbel Masuk PTN - Les Privat SBMPTN" />
            </div>
          </div>
          <div className="top-slider-lps">
            <div className="slider">
              <img className="gallery-kegiatan-lps" src={Gallery5} alt="Program Bimbel Masuk PTN - Les Privat SBMPTN" />
            </div>
          </div>
          <div className="top-slider-lps">
            <div className="slider">
              <img className="gallery-kegiatan-lps" src={Gallery6} alt="Program Bimbel Masuk PTN - Les Privat SBMPTN" />
            </div>
          </div>
        </Slider>
      </div>
    </React.Fragment>
  );
};

export default GalleryLps;
