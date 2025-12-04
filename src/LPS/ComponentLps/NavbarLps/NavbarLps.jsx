import React from "react";
import "./NavbarLps.css";
import { useNavigate } from "react-router-dom";

const NavbarLps = () => {
  const navigate = useNavigate();

  const goToHome = () => {
    navigate("/");
  };
  // const goToRegistrasi = () => {
  //   navigate("/registrasi");
  // };

  return (
    <React.Fragment>
      <div className="parent-navbar-lps">
        <div className="navbar-lps">
          <img
            onClick={() => goToHome()}
            src="https://apps.lesprivatmasukptn.com/images/LOGO2.webp"
            alt="Bimbel Persiapan Seleksi Simak UI CBT UGM UM PTN"
            className="logo-nav-lps"
          />
          <div className="parent-btn-w-quot">
            <a
            // onClick={() => goToRegistrasi()}
            href="/registrasi"
              // href="https://api.whatsapp.com/send?phone=6281311778441&text=Halo%20Kak%20Alfi%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20tanya%20program%20belajar%20Supercamp%20Kedokteran%20UTBK%20SNBT"
              className="button-daftar-sekarang-lps"
            >
              Daftar Sekarang
            </a>
            <span className="text-kuota-sc-lps">*Kuota Terbatas!</span>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default NavbarLps;
