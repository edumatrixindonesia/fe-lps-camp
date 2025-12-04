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
import ListKecHalamanCbtUgm from "../ComponentLps/ListKotaLps/ListHalamanCbtUgm/ListKecHalamanCbtUgm";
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

const HalamanKabCbtUgm = () => {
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
    getKabupaten(id);
  }, [id, query]);
  return (
    <React.Fragment>
      <Helmet>
        <meta
          charSet="utf-8"
          name="description"
          content={`Les Privat UM UGM CBT ${kabupaten.kota_kabupaten} Terbaik. Les
          Privat UTUL UGM Saintek Soshum IPC, Master Teacher Berpengalaman,
          Drilling Soal UTUL, Privat Offline Online, Jadwal Fleksibel,
          Konsultasi Progress Belajar`}
        />
        <title>
          Les Privat UM UGM CBT {`${kabupaten.kota_kabupaten}`} Terbaik Bimbel Privat Intensif Masuk UGM
        </title>
        <link
          rel="canonical"
          href={`
https://bimbelptn.lesprivatmasukptn.com/bimbel-privat-cbt-ugm/${kabupaten.slug}`}
        />
      </Helmet>
      <NavbarLps />
      <JumbotronLps />
      <div className="parent-text-seo-lps">
        <h1 className="text-seo-lps">
          Les Privat UM UGM CBT di {kabupaten.kota_kabupaten} Terbaik - Bimbel
          Privat Intensif Masuk UGM
        </h1>
        <p className="desk-seo-lps">
          Les Privat UM UGM CBT di {kabupaten.kota_kabupaten} Terbaik. Les
          Privat UTUL UGM Saintek Soshum IPC, Master Teacher Berpengalaman,
          Drilling Soal UTUL, Privat Offline Online, Jadwal Fleksibel,
          Konsultasi Progress Belajar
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
      <ListKecHalamanCbtUgm />
      <FaqScLps />
      <BottomCtaLps />
      <Footer />
      <Floatingcta />
    </React.Fragment>
  );
};

export default HalamanKabCbtUgm;
