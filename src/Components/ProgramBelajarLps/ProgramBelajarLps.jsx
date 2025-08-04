import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";
import "./ProgramBelajarLps.css";

const ProgramBelajarLps = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenOline, setIsOpenOline] = useState(false);
  const [isOpenSupercamp, setIsOpenSupercamp] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  const toggleOnline = () => {
    setIsOpenOline(!isOpenOline);
  };

  const toggleSupercamp = () => {
    setIsOpenSupercamp(!isOpenSupercamp);
  };

  return (
    <React.Fragment>
      <h1 className="title-program-belajar">PROGRAM BELAJAR LPS</h1>
      <div className="parent-accordion-program-lps">
        <div className="accordion-container">
          <button className="accordion-button" onClick={toggleAccordion}>
            <span>Privat Offline</span>
            {/* Menampilkan ikon yang berubah sesuai dengan status isOpen */}
            {isOpen ? (
              <FontAwesomeIcon icon={faChevronUp} className="accordion-icon" />
            ) : (
              <FontAwesomeIcon
                icon={faChevronDown}
                className="accordion-icon"
              />
            )}
          </button>
          {isOpen && (
            <div className="accordion-content">
              <ul className="accordion-list">
                <strong>
                  Berlaku untuk semua jenjang pendidikan dan kebutuhan.
                </strong>
                <hr className="line-program-belajar-lps" />
                <li>
                  <strong>Lesprivat Offline:</strong> Guru privat datang ke
                  rumah.
                </li>
                <li>
                  <strong>Area Jangkauan:</strong> Jabodetabek dan sekitarnya.
                </li>
                <li>
                  <strong>Jenjang Pendidikan:</strong> Tersedia untuk semua
                  tingkat pendidikan, mulai dari TK hingga SMA.
                </li>
                <li>
                  <strong>Bidang Studi:</strong> Mata pelajaran lengkap termasuk
                  Matematika, Bahasa Indonesia, Bahasa Inggris, dan Sains.
                </li>
                <li>
                  <strong>Jadwal Fleksibel:</strong> Sesi dapat disesuaikan
                  dengan waktu siswa dan guru.
                </li>
                <li>
                  <strong>Konsultasi Awal:</strong> Sesi konsultasi gratis untuk
                  mendiskusikan kebutuhan dan tujuan belajar siswa.
                </li>
                <li>
                  <strong>Metode Pengajaran:</strong> Pendekatan belajar yang
                  interaktif dan menyenangkan, disesuaikan dengan gaya belajar
                  siswa.
                </li>
              </ul>
            </div>
          )}
        </div>
        <div className="accordion-container">
          <button className="accordion-button" onClick={toggleOnline}>
            <span>Privat Online</span>
            {/* Menampilkan ikon yang berubah sesuai dengan status isOpen */}
            {isOpenOline ? (
              <FontAwesomeIcon icon={faChevronUp} className="accordion-icon" />
            ) : (
              <FontAwesomeIcon
                icon={faChevronDown}
                className="accordion-icon"
              />
            )}
          </button>
          {isOpenOline && (
            <div className="accordion-content">
              <ul className="accordion-list">
                  <strong>
                    Berlaku untuk semua jenjang pendidikan dan kebutuhan.
                  </strong>
                  <hr className="line-program-belajar-lps" />
                <li>
                  <strong>Lesprivat Online:</strong> Belajar via Zoom/Google
                  Meet dengan jadwal yang fleksibel.
                </li>
                <li>
                  <strong>Area Jangkauan:</strong> Seluruh wilayah Indonesia,
                  memungkinkan pembelajaran dari mana saja.
                </li>
                <li>
                  <strong>Fasilitas:</strong> Materi dan soal latihan yang dapat
                  diakses secara digital, serta rekaman sesi untuk referensi
                  belajar ulang.
                </li>
                <li>
                  <strong>Pilihan Tutor:</strong> Pilihan tutor sesuai
                  preferensi jenjang pendidikan dan bidang studi.
                </li>
                <li>
                  <strong>Durasi Sesi:</strong> Sesi belajar berdurasi 1-2 jam,
                  disesuaikan dengan kebutuhan siswa.
                </li>
                <li>
                  <strong>Program Tambahan:</strong> Konsultasi akademik
                  mingguan untuk mengevaluasi perkembangan belajar.
                </li>
              </ul>
            </div>
          )}
        </div>
        <div className="accordion-container">
          <button className="accordion-button" onClick={toggleSupercamp}>
            <span>Supercamp</span>
            {/* Menampilkan ikon yang berubah sesuai dengan status isOpen */}
            {isOpenSupercamp ? (
              <FontAwesomeIcon icon={faChevronUp} className="accordion-icon" />
            ) : (
              <FontAwesomeIcon
                icon={faChevronDown}
                className="accordion-icon"
              />
            )}
          </button>
          {isOpenSupercamp && (
            <div className="accordion-content">
              <ul className="accordion-list">
                <strong>Program Spesialis Bimbel Karantina Masuk PTN</strong>
                <hr className="line-program-belajar-lps" />
                <li>
                  <strong>Supercamp:</strong> Siswa menginap di apartemen.
                </li>
                <li>
                  <strong>Sistem Belajar:</strong> One-on-one tutoring.
                </li>
                <li>
                  <strong>Waktu Pelaksanaan:</strong> 1 bulan menjelang UTBK.
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </React.Fragment>
  );
};

export default ProgramBelajarLps;
