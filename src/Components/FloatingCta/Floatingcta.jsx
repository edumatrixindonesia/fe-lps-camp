import { faClose, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import "./Floatingcta.css";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const Floatingcta = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false); // Menambahkan status untuk animasi penutupan modal

  const openModal = () => {
    setIsModalOpen(true);
    setIsClosing(false); // Reset animasi penutupan saat membuka modal
  };

  const closeModal = () => {
    setIsClosing(true); // Menandakan modal sedang ditutup
    setTimeout(() => {
      setIsModalOpen(false); // Setelah animasi selesai, baru sembunyikan modal
    }, 500); // Durasi yang sama dengan animasi fade-down
  };

  return (
    <div className="whatsapp-container">
      {/* Modal untuk memilih customer service */}
      {isModalOpen && (
        <div className={`modal ${isClosing ? "fade-down" : ""}`}>
          <div className="modal-content">
            <div className="parent-title-modal">
              <h3 className="text-pilih-cs">Pilih Customer Service</h3>
              <FontAwesomeIcon
                className="close"
                onClick={closeModal}
                icon={faClose}
              />
            </div>
            {/* https://api.whatsapp.com/send?phone=6281311778441&text=Halo%20Kak%20Alfi%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20daftar%20bimbel%20Supercamp%20UTBK%20SNBT */}
            {/* https://api.whatsapp.com/send?phone=6281311778441&text=Halo%20Kak%20Alfi%20https://bimbelkedokteranindonesia.com,%20Saya%20tertarik%20*Assessment%20Gratis*,%20bisa%20dijelaskan%20informasi%20selengkapnya */}
            <ul className="service-list">
              {/* Alfi */}
              <a href="https://api.whatsapp.com/send?phone=6281311778441&text=Halo%20Kak%20Alfi%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20daftar%20bimbel%20Supercamp%20UTBK%20SNBT">
                <li className="service-item">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/WhatsApp_icon.png/598px-WhatsApp_icon.png?20200503174721"
                    alt="Bimbel Masuk PTN"
                    className="img-float-wa"
                  />
                  <p
                    className="service-link"
                  >
                    Kak Alfi - 0813-1177-8441
                    <br />
                    <span className="text-cs-edm">
                      (CS Supercamp Matrix)
                    </span>
                  </p>
                </li>
              </a>

              {/* Nia */}
              <a href="https://api.whatsapp.com/send?phone=6282258689993&text=Halo%20Kak%20Nia%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20daftar%20bimbel%20Supercamp%20UTBK%20SNBT">
                <li className="service-item">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/WhatsApp_icon.png/598px-WhatsApp_icon.png?20200503174721"
                    alt="Bimbel Masuk PTN"
                    className="img-float-wa"
                  />
                  <p
                    className="service-link"
                  >
                    Kak Nia - 0822-5868-9993
                    <br />
                    <span className="text-cs-edm">
                      (CS Supercamp Matrix)
                    </span>
                  </p>
                </li>
              </a>

              {/* Rosa */}
              {/* <a href="https://api.whatsapp.com/send?phone=6285887562039&text=Halo%20Kak%20Rosa%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20daftar%20bimbel%20Supercamp%20UTBK%20SNBT">
                <li className="service-item">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/WhatsApp_icon.png/598px-WhatsApp_icon.png?20200503174721"
                    alt="Bimbel Masuk PTN"
                    className="img-float-wa"
                  />
                  <p
                    className="service-link"
                  >
                    Kak Rosa - 0858-8756-2039
                    <br />
                    <span className="text-cs-edm">
                      (CS Supercamp Matrix)
                    </span>
                  </p>
                </li>
              </a> */}

              {/* Lia */}
              <a href="https://api.whatsapp.com/send?phone=6282134093567&text=Halo%20Kak%20Lia%20https://bimbelkedokteranindonesia.com,%20Saya%20ingin%20daftar%20bimbel%20Supercamp%20UTBK%20SNBT">
                <li className="service-item">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/WhatsApp_icon.png/598px-WhatsApp_icon.png?20200503174721"
                    alt="Bimbel Masuk PTN"
                    className="img-float-wa"
                  />
                  <p
                    className="service-link"
                  >
                    Kak Lia - 0821-3409-3567
                    <br />
                    <span className="text-cs-edm">
                      (CS Supercamp Matrix)
                    </span>
                  </p>
                </li>
              </a>
            </ul>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <div className="main-parent-float-wa">
        <label className="label-cta" htmlFor="">
          Chat With Us
        </label>
        <div className="whatsapp-float">
          <button className="whatsapp-btn" onClick={openModal}>
            <FontAwesomeIcon className="icon-wa" icon={faWhatsapp} />
            <span className="whatsapp-badge">1</span>{" "}
            {/* Badge dengan angka 1 */}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Floatingcta;
