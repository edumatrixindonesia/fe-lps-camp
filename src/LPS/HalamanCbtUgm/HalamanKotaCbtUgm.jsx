import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation, useParams } from "react-router-dom";
import Floatingcta from "../../Components/FloatingCta/Floatingcta";
import Footer from "../../Components/Footer/Footer";
import ListAlumni from "../../Components/ListAlumni/ListAlumni";
import PaketBelajarSnbtNew from "../../Components/PaketBelajar/PaketBelajarSnbt/PaketBelajarSnbtNew";
import AlumniKedokteranLps from "../ComponentLps/AlumniKedokteranLps/AlumniKedokteranLps";
import AlumniPtnLps from "../ComponentLps/AlumniPtnLps/AlumniPtnLps";
import BenefitScLps from "../ComponentLps/BenefitScLps/BenefitScLps";
import BottomCtaLps from "../ComponentLps/BottomCtaLps/BottomCtaLps";
import FaqScLps from "../ComponentLps/FaqScLps/FaqScLps";
import FasilitasScLps from "../ComponentLps/FasilitasScLps/FasilitasScLps";
import JadwalKegiatanScLps from "../ComponentLps/JadwalKegiatanScLps/JadwalKegiatanScLps";
import JumbotronLps from "../ComponentLps/JumbotronLps/JumbotronLps";
import KegiatanScLps from "../ComponentLps/KegiatanScLps/KegiatanScLps";
import KerjasamaHotel from "../ComponentLps/KerjasamaHotel/KerjasamaHotel";
import ListKabHalamanCbtUgm from "../ComponentLps/ListKotaLps/ListHalamanCbtUgm/ListKabHalamanCbtUgm";
import LulusanLps from "../ComponentLps/LulusanLps/LulusanLps";
import NavbarLps from "../ComponentLps/NavbarLps/NavbarLps";
import PaketSupercampLps from "../ComponentLps/PaketSupercamp/PaketSupercampLps";
import SlideCtaLps from "../ComponentLps/SlideCtaLps/SlideCtaLps";
import TargetBelajarLps from "../ComponentLps/TargetBelajarLps/TargetBelajarLps";
import TestimoniLps from "../ComponentLps/TestimoniLps/TestimoniLps";
import TutorLpsSc from "../ComponentLps/TutorLpsSc/TutorLpsSc";
import VenueScLps from "../ComponentLps/VenueScLps/VenueScLps";
import VideoScLps from "../ComponentLps/VideoScLps/VideoScLps";
import WaktuPelaksanaanSc from "../ComponentLps/WaktuPelaksanaanSc/WaktuPelaksanaanSc";
import TestimoniLps2 from "../ComponentLps/TestimoniLps2/TestimoniLps2";

const HalamanKotaCbtUgm = () => {
  const { id } = useParams();
  const [kota, setKota] = useState([]);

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
      setKota(response.data);
    };
    getKota(id);
  }, [id, query]);
  return (
    <React.Fragment>
      <Helmet>
        <meta
          charSet="utf-8"
          name="description"
          content={`Bimbel UM UGM CBT ${kota.kota} Terbaik. Les Privat UTUL UGM Saintek Soshum IPC,
          Master Teacher Berpengalaman, Drilling Soal UTUL, Privat Offline
          Online, Jadwal Fleksibel, Konsultasi Progress Belajar`}
        />
        <title>
          Bimbel UM UGM CBT {`${kota.kota}`} Terbaik Bimbel Privat Intensif
          Masuk UGM
        </title>
        <link
          rel="canonical"
          href={`
https://bimbelptn.lesprivatmasukptn.com/les-privat-cbt-ugm/${kota.slug}`}
        />
      </Helmet>
      <NavbarLps />
      <JumbotronLps />
      <div className="parent-text-seo-lps">
        <h1 className="text-seo-lps">
          Bimbel UM UGM CBT di {kota.kota} Terbaik - Bimbel Privat Intensif
          Masuk UGM
        </h1>
        <p className="desk-seo-lps">
          Bimbel UM UGM CBT di {kota.kota} Terbaik. Les Privat UTUL UGM Saintek
          Soshum IPC, Master Teacher Berpengalaman, Drilling Soal UTUL, Privat
          Offline Online, Jadwal Fleksibel, Konsultasi Progress Belajar
        </p>
      </div>
      <LulusanLps />
      <AlumniKedokteranLps />
      <AlumniPtnLps />
      <BenefitScLps />
      <KerjasamaHotel />
      <TargetBelajarLps />
      <FasilitasScLps />
      <PaketSupercampLps />
      <PaketBelajarSnbtNew />
      <WaktuPelaksanaanSc />
      <VenueScLps />
      <JadwalKegiatanScLps />
      <SlideCtaLps />
      <KegiatanScLps />
      <VideoScLps />
      <TutorLpsSc />
      <TestimoniLps />
      <TestimoniLps2 />
      <ListAlumni />
      <ListKabHalamanCbtUgm />
      <FaqScLps />
      <BottomCtaLps />
      <Footer />
      <Floatingcta />
    </React.Fragment>
  );
};

export default HalamanKotaCbtUgm;
