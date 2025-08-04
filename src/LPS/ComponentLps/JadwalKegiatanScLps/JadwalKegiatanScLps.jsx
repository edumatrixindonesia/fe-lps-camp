import React from "react";
import "./JadwalKegiatanScLps.css";

const JadwalKegiatanScLps = () => {
  return (
    <React.Fragment>
      <div className="parent-jadwal-kegiatan-sc-lps">
        <h1 className="title-jadwal-kegiatan-sc-lps">Jadwal Kegiatan</h1>
        <p className="desk-jadwal-kegiatan">
          Berikut merupakan gambaran untuk jadwal kegiatan Supercamp yang akan
          diadakan di Dekat Universitas Indonesia (Depok) dan area sekitar
          Universitas Gadjah Mada (Yogyakarta)
        </p>
        <div className="box-img-jadwal-kegiatan">
          <img
            src="https://edumatrix-indonesia.com/wp-content/uploads/2022/12/Frame-636-600x757.jpg"
            alt="Bimbel Spesialis Masuk Kedokteran"
            className="img-jadwal-kegiatan-sc-lps"
          />
          <img
            src="https://edumatrix-indonesia.com/wp-content/uploads/2022/12/Frame-550-600x799.jpg"
            alt="Bimbel Spesialis Masuk Kedokteran"
            className="img-jadwal-kegiatan-sc-lps"
          />
        </div>
      </div>
    </React.Fragment>
  );
};

export default JadwalKegiatanScLps;
