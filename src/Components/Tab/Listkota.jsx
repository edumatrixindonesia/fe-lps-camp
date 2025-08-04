import React, { useEffect, useState } from "react";
import Tabs from "./Tabs";
import Tab from "./Tab";
import "./Tab.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCity } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import jangkauanKota from "../../assets/kota.png";
import city from "../../assets/city.png";

const Listkota = () => {
  const [kota, setKota] = useState([]);
  // const [program, setProgram] = useState([]);
  // const [mapel, setMapel] = useState([]);

  useEffect(() => {
    fetchKota();
    // fetchKelas();
    // fetchMapel();
  }, []);

  const fetchKota = () => {
    fetch("https://apilps.edusmart-indonesia.com/kota")
      .then((res) => res.json())
      .then((data) => {
        setKota(data);
      });
  };

  // const fetchKelas = () => {
  //   fetch(`https://apilps.edusmart-indonesia.com/kelas`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setProgram(data);
  //     });
  // };

  // const fetchMapel = () => {
  //   fetch("https://apilps.edusmart-indonesia.com/matapelajaran")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setMapel(data);
  //     });
  // };

  return (
    <div className="container-all-tab">
      <h1 className="supertitle-list-kota">LAYANAN BELAJAR LPS</h1>
      <Tab title="WILAYAH">
        <div className="parent-list-kota">
          {kota.map((item, index) => (
            <Link
              className="btn-kota"
              key={index}
              onClick={() => {
                window.location.href = `/les-privat-di-kota/${item.slug}`;
              }}
            >
              {item.kota}
            </Link>
          ))}
        </div>
      </Tab>
    </div>
  );
};

export default Listkota;
