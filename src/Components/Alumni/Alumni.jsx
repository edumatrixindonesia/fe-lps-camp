import React from "react";
import "./Alumni.css";
import alumni1 from "../../assets/alumni_edumatrix/Group 554.png";
import alumni2 from "../../assets/alumni_edumatrix/Group 555.png";
import alumni3 from "../../assets/alumni_edumatrix/Group 556.png";
import alumni4 from "../../assets/alumni_edumatrix/Group 557.png";

const Alumni = () => {
  return (
    <div className="container-alumni">
      <h1 className="title-alumni">IKUTI JEJAK ALUMNI LPS</h1>
      <p className="desk-alumni">
        LPS Jakarta adalah lembaga les pivat spesialis masuk PTN Favorit yang
        dikelola oleh “Excellent Team”. Dengan tagline “Your Learning Partner
        for Success” kami berupaya menjadi partner terbaik membantu siswa masuk
        PTN Favorit. Tim Tutor Program Masuk PTN adalah mahasiswa & alumni dari
        UI, ITB, UGM, STAN, STIS dan PTN Terbaik lainnya. Fokus kami adalah
        menjadi mitra terbaik siswa dalam meraih PTN Favorit di Indonesia.
      </p>
      <div className="box-alumni" id="style-2">
        <div className="parent-alumni">
          <img className="img-alumni" src={alumni1} alt="Bimbel Masuk UGM" />
          <img className="img-alumni" src={alumni2} alt="Bimbel Masuk UGM" />
          <img className="img-alumni" src={alumni3} alt="Bimbel Masuk UGM" />
          <img className="img-alumni" src={alumni4} alt="Bimbel Masuk UGM" />
        </div>
      </div>
    </div>
  );
};

export default Alumni;
