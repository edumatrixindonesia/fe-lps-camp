import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation, useParams } from "react-router-dom";
import Floatingcta from "../../Components/FloatingCta/Floatingcta";
import Footer from "../../Components/Footer/Footer";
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
import ListKelHalamanPtn from "../ComponentLps/ListKotaLps/ListHalamanPtn/ListKelHalamanPtn";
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
import ListKelHalamanSimakUi from "../ComponentLps/ListKotaLps/ListHalamanSimakUi/ListKelHalamanSimakUi";
import ListAlumni from "../../Components/ListAlumni/ListAlumni";
import TestimoniLps2 from "../ComponentLps/TestimoniLps2/TestimoniLps2";

const HalamanKecSimakUi = () => {
  const { id, kecSlug } = useParams();
  const [kecamatan, setKecamatan] = useState([]);

  function useQuery() {
    const { search } = useLocation();
    return useMemo(() => new URLSearchParams(search), [search]);
  }

  const query = useQuery();
  const axiosJWT = axios.create();

  useEffect(() => {
    const getKecamatan = async () => {
      const response = await axiosJWT.get(
        `https://apilps.edusmart-indonesia.com/kecamatankab/${kecSlug}`,
        {
          headers: {
            Authorization: `Bearer`,
          },
        }
      );
      setKecamatan(response.data);
    };
    getKecamatan(id);
}, [id, query]);
  return (
    <React.Fragment>
      <Helmet>
        <meta
          charSet="utf-8"
          name="description"
          content={`Guru Bimbingan Simak UI ${kecamatan.kecamatan} Program Belajar Les Privat Simak UI dan Simak KKI,
          Modul Simak UI, Drilling Soal, Konsultasi Jurusan, Try Out Simak UI,
          Belajar All Subtes Simak UI dan KKI, Offline dan Online`}
        />
        <title>
          Bimbingan Simak UI {`${kecamatan.kecamatan}`} Intensif Privat Program
          Simak UI dan Kelas Internasional
        </title>
        <link
          rel="canonical"
          href={`
https://bimbelptn.lesprivatmasukptn.com/bimbingan-simak-ui/${kecamatan.slug}`}
        />
      </Helmet>
      <NavbarLps />
      <JumbotronLps />
      <div className="parent-text-seo-lps">
        <h1 className="text-seo-lps">
          Bimbingan Simak UI {kecamatan.kecamatan} - Intensif Privat Program
          Simak UI dan Kelas Internasional
        </h1>
        <p className="desk-seo-lps">
          Bimbingan Simak UI - Program Belajar Les Privat Simak UI dan Simak KKI,
          Modul Simak UI, Drilling Soal, Konsultasi Jurusan, Try Out Simak UI,
          Belajar All Subtes Simak UI dan KKI, Offline dan Online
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
      <ListKelHalamanSimakUi />
      <FaqScLps />
      <BottomCtaLps />
      <Footer />
      <Floatingcta />
    </React.Fragment>
  );
};

export default HalamanKecSimakUi;
