import React from "react";
import { Helmet } from "react-helmet-async";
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
import ListKotaHalamanPtn from "../ComponentLps/ListKotaLps/ListHalamanPtn/ListKotaHalamanPtn";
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

const HalamanPtn = () => {
  return (
    <React.Fragment>
      <Helmet>
        <meta
          charSet="utf-8"
          name="description"
          content="Bimbel Masuk PTN Terbaik Berpengalaman. Intensif Privat Sukses Masuk PTN, Modul UTBK SNBT Lengkap, Tryout UTBK Online, Konsultasi Jurusan dan PTN, Privat Semua Subtes UTBK, Report Progress"
        />
        <title>
          Bimbel Masuk PTN Program Intensif Privat UTBK SNBT Spesialis Masuk
          PTN Undip Unair Unpad UB Udayana Simak UI CBT UGM & UM PTN Online
          & Guru Datang ke Rumah
        </title>
        <link rel="canonical" href="
https://bimbelptn.lesprivatmasukptn.com/bimbel-masuk-ptn" />
      </Helmet>
      <NavbarLps />
      <JumbotronLps />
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
      <TestimoniLps />
      <ListKotaHalamanPtn />
      <FaqScLps />
      <BottomCtaLps />
      <Footer />

      {/* Float */}
      <Floatingcta />
    </React.Fragment>
  );
};

export default HalamanPtn;
