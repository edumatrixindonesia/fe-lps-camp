import React from "react";
import jumbotron from "../../../assets/Supercamp/Jumbotron.webp";
import "./JumbotronLps.css";
import fillJumbotronSecond from "../../../assets/Supercamp/bg_salma_2.webp";
import fillJumbotronSecond2 from "../../../assets/Supercamp/bg_salma_3.png";
import mobJumbotron from "../../../assets/Supercamp/MOB_JUMBOTRON.webp";
import logoScLps from "../../../assets/Supercamp/LOGO_SUPERCAMP.webp";
import logoIntensive from "../../../assets/new/logo_intensive_class_utbk_snbt_2025.webp";
import titleJumbotron from "../../../assets/new/bimbel_utbk_snbt_2025.webp";

const JumbotronLps = () => {
  return (
    <React.Fragment>
      <img
        src={jumbotron}
        alt="Bimbel Masuk Kedokteran dan PTN Favorit"
        className="jumbotron-lps"
      />
      <img
        src={mobJumbotron}
        alt="Bimbel Masuk Kedokteran dan PTN Favorit"
        className="jumbotron-lps-mobile"
      />
      <div className="box-second-jumbotron">
        <div className="parent-main-title-jumbotron">
          <img
            src={titleJumbotron}
            alt="Bimbel Masuk Kedokteran dan PTN Favorit"
            className="main-title-jumbotron"
          />
          <div className="parent-teks-top-jumbotron">
            <p className="teks-top-jumbotron">
              BIMBEL MASUK PTN - Bimbel Masuk UI ITB UGM IPB Unair ITS Undip
              Unpad & Perguruan Tinggi Negeri Favorit. Jalur UTBK SNBT, SIMAK
              UI, SIMAK KKI UI, UM UGM CBT, IUP UGM, UM UNDIP, IUP UNDIP, &
              Ujian Mandiri PTN
            </p>
          </div>
          <div className="parent-btn-konsul-proposal">
            <a className="btn-konsul-proposal" href="tel:082258689993">
              <span class="material-symbols-outlined">call</span>Konsultasi
              Gratis
            </a>
            <a
              className="btn-konsul-proposal-2"
              href="https://api.whatsapp.com/send?phone=6281311778441&text=Halo%20Kak%20Alfi%20https://bimbelkedokteranindonesia.com,%20saya%20ingin%20tahu%20mengenai%20Program%20Supercamp%20Matrix%2C%20Bimbel%20Persiapan%20Masuk%20PTN.%20Bagaimana%20penjelasan%20detail%20programnya%3F"
            >
              <span class="material-symbols-outlined">picture_as_pdf</span>
              Request Proposal
            </a>
          </div>
        </div>
        {/* <img src={fillJumbotronSecond} alt="Les Privat Masuk Kedokteran" className="img-second-jumbtron" /> */}
        <div className="parent-logo-sc-lps">
          {/* <img
            src={logoScLps}
            alt="Bimbel Masuk PTN Favorit"
            className="logo-supercamp-lps"
          /> */}
        </div>
        <div className="parent-text-fill-jumbotron-lps">
          <h2 className="title-fill-jumbotron">SUPERCAMP MATRIX 2026</h2>
          <p className="desk-fill-jumbotron">
            Supercamp Matrix 2026 adalah program belajar berbasis karantina yang
            dirancang khusus untuk mempercepat kemampuan siswa dalam memahami
            dan mengerjakan soal, sehingga meraih skor terbaik serta
            meningkatkan peluang lolos ke Fakultas Kedokteran dan Perguruan
            Tinggi Negeri (PTN) favorit di Indonesia.
          </p>
        </div>

        <div className="parent-logo-sc-lps">
          {/* <img
            src={logoIntensive}
            alt="Bimbel Masuk PTN Favorit"
            className="logo-supercamp-lps"
          /> */}
        </div>
        <div className="parent-text-fill-jumbotron-lps-intensive">
          <h2 className="title-fill-jumbotron">
            PRIVAT ONLINE & OFFLINE MATRIX 2026
          </h2>
          <p className="desk-fill-jumbotron">
            Program Intensive Class adalah program bimbel privat untuk masuk
            Perguruan Tinggi Negeri (PTN) yang menawarkan pembelajaran fleksibel
            dan efektif. Program ini terdiri dari privat online dan offline
            dengan tutor berpengalaman, kelas kecil, bahan ajar lengkap, dan
            dukungan teknologi.
          </p>
        </div>
      </div>
    </React.Fragment>
  );
};

export default JumbotronLps;
