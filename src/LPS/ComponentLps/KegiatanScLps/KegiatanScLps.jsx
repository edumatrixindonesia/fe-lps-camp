import React from "react";
import "./KegiatanScLps.css";
import kegiatan_1 from "../../../assets/Supercamp/kegiatan/kegiatan_1.webp";
import kegiatan_2 from "../../../assets/Supercamp/kegiatan/kegiatan_2.webp";
import kegiatan_3 from "../../../assets/Supercamp/kegiatan/kegiatan_3.webp";
import kegiatan_4 from "../../../assets/Supercamp/kegiatan/kegiatan_4.webp";
import kegiatan_5 from "../../../assets/new/kegiatan_supercamp_lps/kegiatan_bimbingan_utbk_snbt_1.webp";
import kegiatan_6 from "../../../assets/new/kegiatan_supercamp_lps/kegiatan_bimbingan_utbk_snbt_2.webp";
import kegiatan_7 from "../../../assets/new/kegiatan_supercamp_lps/kegiatan_bimbingan_utbk_snbt_3.webp";
import kegiatan_8 from "../../../assets/new/kegiatan_supercamp_lps/kegiatan_bimbingan_utbk_snbt_4.webp";

const KegiatanScLps = () => {
  return (
    <React.Fragment>
      <div className="parent-all-kegiatan-sc-lps">
        <h1 className="title-kegiatan-sc-lps">Kegiatan Seru di Supercamp</h1>
        <div className="box-img-kegiatan-sc-lps">
          <img src={kegiatan_5} alt="Bimbingan Privat Masuk UI UGM ITB UNDIP UNPAD" className="img-kegiatan-sc-lps" />
          <img src={kegiatan_6} alt="Bimbingan Privat Masuk UI UGM ITB UNDIP UNPAD" className="img-kegiatan-sc-lps" />
          <img src={kegiatan_7} alt="Bimbingan Privat Masuk UI UGM ITB UNDIP UNPAD" className="img-kegiatan-sc-lps" />
          <img src={kegiatan_8} alt="Bimbingan Privat Masuk UI UGM ITB UNDIP UNPAD" className="img-kegiatan-sc-lps" />
          <img src={kegiatan_1} alt="Bimbingan Privat Masuk UI UGM ITB UNDIP UNPAD" className="img-kegiatan-sc-lps" />
          <img src={kegiatan_2} alt="Bimbingan Privat Masuk UI UGM ITB UNDIP UNPAD" className="img-kegiatan-sc-lps" />
          <img src={kegiatan_3} alt="Bimbingan Privat Masuk UI UGM ITB UNDIP UNPAD" className="img-kegiatan-sc-lps" />
          <img src={kegiatan_4} alt="Bimbingan Privat Masuk UI UGM ITB UNDIP UNPAD" className="img-kegiatan-sc-lps" />
        </div>
      </div>
    </React.Fragment>
  );
};

export default KegiatanScLps;
