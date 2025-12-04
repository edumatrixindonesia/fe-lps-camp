import React from "react";
import "./BottomCtaLps.css";
import modelCta from "../../../assets/Supercamp/cta_bottom/model_CTA.webp";

const BottomCtaLps = () => {
  return (
    <React.Fragment>
      <div className="box-cta-bottom">
        <h1 className="title-cta-bottom-lps">Raih Masa Depan Terbaik</h1>
        <p className="desk-cta-bottom-lps">
          Gabung Sekarang, Sebelum Kehabisan Kursi!
        </p>
        <div className="parent-button-cta">
          <div className="child-cta-bottom-lps">
            <h2 className="title-cs-lps">Admin 1 - Kak Alfi</h2>
            <h3 className="no-cs-lps">0813-1177-8441</h3>
            <div className="parent-btn-call-chat">
              <a href="https://api.whatsapp.com/send?phone=6281311778441&text=Hallo,%20Ms.%20Alfi%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20tanya%20mengenai%20privat%20Persiapan%20Masuk%20PTN.%20Apa%20saja%20program%20dan%20pilihan%20paket%20sesinya?">
                <button className="button-cta-bottom-lps">
                  <span class="material-symbols-outlined">forum</span> CHAT NOW
                </button>
              </a>
              <a href="tel:+6281311778441">
                <button className="button-cta-bottom-lps">
                  <span class="material-symbols-outlined">call</span> CALL NOW
                </button>
              </a>
            </div>
          </div>
          <div className="child-cta-bottom-lps">
            <h2 className="title-cs-lps">Admin 2 - Kak Nia</h2>
            <h3 className="no-cs-lps">0822-5868-9993</h3>
            <div className="parent-btn-call-chat">
              <a href="https://api.whatsapp.com/send?phone=6282258689993&text=Hallo,%20Ms.%20Nia%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20tanya%20mengenai%20privat%20Persiapan%20Masuk%20PTN.%20Apa%20saja%20program%20dan%20pilihan%20paket%20sesinya?">
                <button className="button-cta-bottom-lps">
                  <span class="material-symbols-outlined">forum</span> CHAT NOW
                </button>
              </a>
              <a href="tel:+6282258689993">
                <button className="button-cta-bottom-lps">
                  <span class="material-symbols-outlined">call</span> CALL NOW
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default BottomCtaLps;
