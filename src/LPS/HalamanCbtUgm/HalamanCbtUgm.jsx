import React from "react";
import { Helmet } from "react-helmet-async";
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
import ListKotaHalamanCbtUgm from "../ComponentLps/ListKotaLps/ListHalamanCbtUgm/ListKotaHalamanCbtUgm";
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

const HalamanCbtUgm = () => {
  return (
    <React.Fragment>
      <Helmet>
        <meta
          charSet="utf-8"
          name="description"
          content="Bimbel UM UGM CBT Terbaik. Les Privat UTUL UGM Saintek Soshum IPC, Master Teacher Berpengalaman, Drilling Soal UTUL, Privat Offline Online, Jadwal Fleksibel, Konsultasi Progress Belajar"
        />
        <title>
          Bimbel UM UGM CBT Terbaik Bimbel Privat Intensif Masuk UGM
        </title>
        <link rel="canonical" href="
https://bimbelptn.lesprivatmasukptn.com/bimbel-cbt-ugm" />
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
      <TestimoniLps2 />
      <ListAlumni />
      <ListKotaHalamanCbtUgm />
      <FaqScLps />
      <BottomCtaLps />
      <Footer />

      {/* Float */}
      <Floatingcta />
    </React.Fragment>
  );
};

export default HalamanCbtUgm;
