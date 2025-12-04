import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation, useParams } from "react-router-dom";
import rumahAdat from "../../../assets/head_content/OSN KSN.png";
import tanyaProgram from "../../../assets/tanya_program.png";
import GaleriKegiatan from "../../../Program/BimbelOsn/GaleriKegiatan/GaleriKegiatan";
import PromoOsn from "../../../Program/BimbelOsn/PromoOsn/PromoOsn";
import SuccessOsn from "../../../Program/BimbelOsn/SuccessOsn/SuccessOsn";
import Asalsekolah from "../../AsalSekolah/Asalsekolah";
import BestProgramKsn2 from "../../BestProgram/BestProgram2/BestProgramKsn2/BestProgramKsn2";
import Bottombar from "../../BottomBar/Bottombar";
import Faq from "../../Faq/Faq";
import Floatingcta from "../../FloatingCta/Floatingcta";
import Footer from "../../Footer/Footer";
import Keunggulan from "../../Keunggulan/Keunggulan";
import Liputan from "../../Liputan/Liputan";
import Masterteacher from "../../MasterTeacher/Masterteacher";
import Navbar from "../../Navbar/Navbar";
import PaketBelajarOsn from "../../PaketBelajar/PaketBelajarOsn/PaketBelajarOsn";
import ListKabupatenKsn from "../../Tab/TabKsn/ListKabupatenKsn";
import Testimoni from "../../Testimoni/Testimoni";
import Voucer from "../../Voucer/Voucer";

const HalamanKotaKsn = ({ setProgress }) => {
  const { id } = useParams();
  const [kotaosn, setKotaosn] = useState([]);

  function useQuery() {
    const { search } = useLocation();
    return useMemo(() => new URLSearchParams(search), [search]);
  }

  const query = useQuery();
  const axiosJWT = axios.create();

  useEffect(() => {
    const getKota = async () => {
      const response = await axiosJWT.get(
        `https://apilps.edusmart-indonesia.com/kota/${id}`,
        {
          headers: {
            Authorization: `Bearer`,
          },
        }
      );
      setKotaosn(response.data);
    };
    id;
    getKota(id);

    setProgress(60);
    setTimeout(() => {
      setProgress(100);
    }, 50);
  }, [id, query]);

  return (
    <React.Fragment>
      <Navbar />
      <Helmet>
        <meta
          charSet="utf-8"
          name="description"
          content="Bimbel Kompetisi Sains Nasional (OSN/KSN), SD-SMP-SMA terbaik terbaik dengan sistem belajar mengajar yang berkualitas #1 - Les Privat SBMPTN"
        />
        <title>
          Bimbel Kompetisi Sains Nasional (KSN) di {`${kotaosn.kota}`} - SD,
          SMP, SMA Terbaik #1 - Les Privat SBMPTN
        </title>
        <link rel="canonical" href={`
https://bimbelptn.lesprivatmasukptn.com/pelatihan-osn-ksn/${kotaosn.slug}`} />
      </Helmet>
      <Navbar />
      <div className="container-halaman-kota">
        <div className="content-kota">
          <div className="teks-content">
            <h2 className="title-halaman-kota">
              Bimbel Kompetisi Sains Nasional (KSN) di {kotaosn.kota} - SD, SMP,
              SMA
            </h2>

            <div className="paragraf-kota">
              <p>
                Bimbel Les Privat di Kota {kotaosn.kota} untuk Persiapan
                Kompetisi Sains Nasional (KSN) jenjang SD - SMP - SMA
              </p>
              <p className="child-paragraf-kota">
                Dapatkan layanan Les Privat kapan pun dan dimana pun dengan
                lebih dari 5.000 Master Teacher Edumatrix yang siap memberikan
                pelayanan terbaik.
              </p>
            </div>
          </div>
          <a className="parent-img-modeltanya-program" href="">
            <img
              className="rumah-adat"
              src={rumahAdat}
              alt="Bimbel OSN SD SMP SMA Terbaik - Les Privat SBMPTN"
            />
          </a>

          <a
            className="parent-img-modeltanya-program"
            href="https://wa.me/+6285774023474?text=Halo%20Kak%20Silvi%20Saya%20ingin%20tanya%20les%20privat%20untuk%20Kelas%20:%0aMapel%20:%20%0aKurikulum%20:%20%0aWilayah%20:"
          >
            <img
              className="model-program-kota"
              src={tanyaProgram}
              alt="Bimbel OSN SD SMP SMA Terbaik - Les Privat SBMPTN"
            />
          </a>
        </div>
        <BestProgramKsn2 />
        <SuccessOsn />
        <PaketBelajarOsn />
        <GaleriKegiatan />
        <Voucer />
        <Testimoni />
        <Keunggulan />
        <Masterteacher />
        <Liputan />
        <ListKabupatenKsn />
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

export default HalamanKotaKsn;
