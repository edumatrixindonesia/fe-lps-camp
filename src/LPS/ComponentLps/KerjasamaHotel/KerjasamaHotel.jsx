import React from "react";
import "./KerjasamaHotel.css";
import mmUgm from "../../../assets/Supercamp/kerjasama hotel/Hotel_UGM.webp";
import dave from "../../../assets/Supercamp/kerjasama hotel/dave_logo.png"

const KerjasamaHotel = () => {
  return (
    <React.Fragment>
      <div className="super-parent-box-kerjasama-hotel-lps">
        <div className="box-kerjasama-hotel-lps">
          <h1 className="title-kerjasama-hotel">Bekerjasama dengan</h1>
          <div className="parent-logo-kerjasama-hotel">
            <img src={mmUgm} alt="Supercamp Masuk Kedokteran UI UGM IPB UNPAD UNDIP" className="mm-ugm" />
            <img src={dave} alt="Supercamp Masuk Kedokteran UI UGM IPB UNPAD UNDIP" className="mm-ugm" />
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default KerjasamaHotel;
