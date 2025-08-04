import React from "react";
import "./VisiMisiLps.css";

const VisiMisiLps = () => {
  return (
    <React.Fragment>
      <div className="parent-visi-misi">
        <h1 className="title-visi-misi">VISI MISI LPS</h1>
        <div className="container-visi-misi">
          <div className="box-visi-misi">
            <div className="text-img-visi-misi">
              <img
                className="img-visi-misi"
                src="https://apps.lesprivatmasukptn.com/images/visi-misi/VISI.webp"
                alt="Bimbel SNBT Masuk UI UGM ITB Undip Unpad"
              />
              <p className="text-visi-misi">Visi</p>
            </div>
            <p className="desk-visi-misi">
              Menjadi lembaga pendidikan privat terbaik di Indonesia yang
              mencetak siswa berprestasi dan berkarakter unggul.
            </p>
          </div>
          {/* === */}
          <div className="box-visi-misi">
            <div className="text-img-visi-misi">
              <img
                className="img-visi-misi"
                src="https://apps.lesprivatmasukptn.com/images/visi-misi/MISI.webp"
                alt="Bimbel SNBT Masuk UI UGM ITB Undip Unpad"
              />
              <p className="text-visi-misi">Misi</p>
            </div>
            <p className="desk-visi-misi">
              Memberikan layanan les privat berkualitas dengan guru-guru terbaik
              dan metode pembelajaran yang inovatif untuk menciptakan siswa yang
              unggul dalam akademik maupun non-akademik.
            </p>
          </div>
          {/* === */}
          <div className="box-visi-misi">
            <div className="text-img-visi-misi">
              <img
                className="img-visi-misi"
                src="https://apps.lesprivatmasukptn.com/images/visi-misi/FILOSOFI.webp"
                alt="Bimbel SNBT Masuk UI UGM ITB Undip Unpad"
              />
              <p className="text-visi-misi">Filosofi</p>
            </div>
            <p className="desk-visi-misi">
              Pendidikan adalah investasi terbaik yang membangun masa depan dan
              menginspirasi generasi penerus untuk terus berkembang.
            </p>
          </div>
          {/* === */}
          <div className="box-visi-misi">
            <div className="text-img-visi-misi">
              <img
                className="img-visi-misi"
                src="https://apps.lesprivatmasukptn.com/images/visi-misi/PROMISE.webp"
                alt="Bimbel SNBT Masuk UI UGM ITB Undip Unpad"
              />
              <p className="text-visi-misi">Promise</p>
            </div>
            <p className="desk-visi-misi">
              Kami berkomitmen untuk memberikan bimbingan terbaik dengan
              pendekatan yang personal sehingga setiap siswa mencapai potensi
              maksimalnya.
            </p>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default VisiMisiLps;
