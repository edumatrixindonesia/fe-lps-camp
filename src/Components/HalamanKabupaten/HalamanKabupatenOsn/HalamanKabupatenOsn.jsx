import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation, useParams } from "react-router-dom";
import headOsn from "../../../assets/head_content/osn.png";
import modelTanyaProgram from "../../../assets/tanya_program.png";
import GaleriKegiatan from "../../../Program/BimbelOsn/GaleriKegiatan/GaleriKegiatan";
import PromoOsn from "../../../Program/BimbelOsn/PromoOsn/PromoOsn";
import SuccessOsn from "../../../Program/BimbelOsn/SuccessOsn/SuccessOsn";
import Asalsekolah from "../../AsalSekolah/Asalsekolah";
import BestProgramOsn2 from "../../BestProgram/BestProgram2/BestProgramOsn2/BestProgramOsn2";
import Bottombar from "../../BottomBar/Bottombar";
import Faqtni from "../../Faq/FaqTni/FaqTni";
import Floatingcta from "../../FloatingCta/Floatingcta";
import Footer from "../../Footer/Footer";
import Keunggulan from "../../Keunggulan/Keunggulan";
import Liputan from "../../Liputan/Liputan";
import Masterteacher from "../../MasterTeacher/Masterteacher";
import Navbar from "../../Navbar/Navbar";
import PaketBelajarOsn from "../../PaketBelajar/PaketBelajarOsn/PaketBelajarOsn";
import ListKecamatanOsn from "../../Tab/TabOsn/ListKecamatanOsn";
import Testimoni from "../../Testimoni/Testimoni";
import Voucer from "../../Voucer/Voucer";
import Faq from "../../Faq/Faq";

const HalamankabupatenOsn = ({ setProgress }) => {
  const { id } = useParams();
  const [kabupaten, setKabupaten] = useState([]);

  function useQuery() {
    const { search } = useLocation();
    return useMemo(() => new URLSearchParams(search), [search]);
  }

  const query = useQuery();
  const axiosJWT = axios.create();

  useEffect(() => {
    const getKabupaten = async () => {
      const response = await axiosJWT.get(
        `https://apilps.edusmart-indonesia.com/ibukotakabupaten/${id}`,
        {
          headers: {
            Authorization: `Bearer`,
          },
        }
      );
      setKabupaten(response.data);
    };
    id;
    getKabupaten(id);

    setProgress(60);
    setTimeout(() => {
      setProgress(100);
    }, 50);
  }, [id, query]);

  return (
    <React.Fragment>
      <Helmet>
        <meta
          charSet="utf-8"
          name="description"
          content="Bimbel Les Privat OSN, ISO, IMO, SD-SMP-SMA terbaik terbaik dengan sistem belajar mengajar yang berkualitas #1 - Les Privat SBMPTN"
        />
        <title>
          Les Privat Olimpiade Sains Nasional (OSN) di{" "}
          {`${kabupaten.kota_kabupaten}`} - SD, SMP, SMA Terbaik #1 - Edumatrix
          Indonesia
        </title>
        <link rel="canonical" href={`
https://bimbelptn.lesprivatmasukptn.com/bimbel-osn/kabupaten/${kabupaten.slug}`} />
      </Helmet>
      <Navbar />
      <div className="container-halaman-kabupaten">
        <div className="content-kabupaten">
          <div className="teks-content">
            <h2 className="title-halaman-kabupaten">
              Les Privat Olimpiade Sains Nasional (OSN) di{" "}
              {kabupaten.kota_kabupaten} - SD, SMP, SMA Terbaik
            </h2>
            <div className="paragraf-kabupaten">
              <p>
                Les Privat di Kabupaten {kabupaten.kota_kabupaten} untuk
                Persiapan Seleksi Olimpiade Sains Nasional (OSN) jenjang SD -
                SMP - SMA
              </p>
              <p className="child-paragraf-kabupaten">
                Dapatkan layanan Les Privat kapan pun dan dimana pun dengan
                lebih dari 5.000 Master Teacher Edumatrix yang siap memberikan
                pelayanan terbaik.
              </p>
            </div>
          </div>
          <a className="parent-img-modeltanya-program" href="">
            <img
              className="rumah-adat"
              src={headOsn}
              alt="Bimbel Persiapan OSN SD-SMP-SMA"
            />
          </a>

          <a
            className="parent-img-modeltanya-program"
            href="https://wa.me/+6285774023474?text=Halo%20Kak%20Silvi%20Saya%20ingin%20tanya%20les%20privat%20untuk%20Kelas%20:%0aMapel%20:%20%0aKurikulum%20:%20%0aWilayah%20:"
          >
            <img
              className="model-program-kota"
              src={modelTanyaProgram}
              alt="Bimbel Persiapan OSN SD-SMP-SMA"
            />
          </a>
        </div>
        <BestProgramOsn2 />
        <SuccessOsn />
        <PaketBelajarOsn />
        <GaleriKegiatan />
        <Voucer />
        <Testimoni />
        <Keunggulan />
        <Masterteacher />
        <Liputan />
        <ListKecamatanOsn />
        <Faq />
        <Asalsekolah />
        <PromoOsn />
      </div>
      <Footer />
      <Bottombar />
      <Floatingcta />
    </React.Fragment>
  );
};

export default HalamankabupatenOsn;
