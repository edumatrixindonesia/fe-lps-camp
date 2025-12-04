import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import Floatingcta from "../../Components/FloatingCta/Floatingcta";
import AlumniKedokteranLps from "../ComponentLps/AlumniKedokteranLps/AlumniKedokteranLps";
import AlumniPtnLps from "../ComponentLps/AlumniPtnLps/AlumniPtnLps";
import BenefitScLps from "../ComponentLps/BenefitScLps/BenefitScLps";
import FaqScLps from "../ComponentLps/FaqScLps/FaqScLps";
import FasilitasScLps from "../ComponentLps/FasilitasScLps/FasilitasScLps";
import GalleryLps from "../ComponentLps/GalleryLps/GalleryLps";
import JadwalKegiatanScLps from "../ComponentLps/JadwalKegiatanScLps/JadwalKegiatanScLps";
import JumbotronLps from "../ComponentLps/JumbotronLps/JumbotronLps";
import KegiatanScLps from "../ComponentLps/KegiatanScLps/KegiatanScLps";
import KerjasamaHotel from "../ComponentLps/KerjasamaHotel/KerjasamaHotel";
import ListKecLps from "../ComponentLps/ListKotaLps/ListKecLps";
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
import { Helmet } from "react-helmet-async-async";
import Footer from "../../Components/Footer/Footer";
import BottomCtaLps from "../ComponentLps/BottomCtaLps/BottomCtaLps";
import PaketBelajarSnbtNew from "../../Components/PaketBelajar/PaketBelajarSnbt/PaketBelajarSnbtNew";
import ListAlumni from "../../Components/ListAlumni/ListAlumni";
import TestimoniLps2 from "../ComponentLps/TestimoniLps2/TestimoniLps2";

const HalamanKabLps = () => {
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
          content={`Les Privat UTBK SNBT ${kabupaten.kota_kabupaten} Bimbingan Masuk
        PTN dan Kedokteran Undip Unair Unpad UB Udayana Simak UI CBT UGM & UM PTN Online & Guru Datang ke Rumah`}
        />
        <title>
          Les Privat UTBK SNBT {`${kabupaten.kota_kabupaten}`} Bimbingan
          Masuk PTN dan Kedokteran Undip Unair Unpad UB Udayana Simak UI CBT
          UGM & UM PTN
        </title>
        <link
          rel="canonical"
          href={`
https://bimbelptn.lesprivatmasukptn.com/les-privat-supercamp-utbk-snbt/${kabupaten.slug}`}
        />
      </Helmet>
      <NavbarLps />
      <JumbotronLps />
      <div className="parent-text-seo-lps">
        <h1 className="text-seo-lps">
          Les Privat UTBK SNBT di {kabupaten.kota_kabupaten} - Bimbingan Masuk
          PTN dan Kedokteran
        </h1>
        <p className="desk-seo-lps">
          Bimbel LPS adalah solusi terbaik untuk Anda yang membutuhkan layanan
          intensif privat persiapan UTBK SNBT dan Bimbel Karantina Masuk PTN &
          Kedokteran. Kami hadir untuk mendampingi Anda Sukses Masuk PTN Impian.
          Dengan pendampingan yang intensif dari master teacher berkompeten dan
          berpengalaman, setiap tahunnya ratusan siswa berhasil lolos masuk
          jurusan yang dicita-citakan.
          <br />
          <br />
          Bagi kami setiap siswa memiliki potensi belajarnya masing - masing
          yang dapat dikembangkan untuk kemudian bisa sukses meraih target
          jurusan dan PTN yang diinginkan. Kami percaya bahwa setiap siswa akan
          bisa membangkitkan potensi dan bakatnya dengan terus berlatih dan
          mendapat pendampingan belajar yang tepat serta maksimal. Bimbel LPS
          dengan layanan program yang sudah proven dan beragam pilihan paket
          belajar yang bisa dipilih siap menjadi pilihan terbaik Anda. Bersama
          Bimbel LPS - Sukses Raih PTN Impian.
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
      <ListKecLps />
      <FaqScLps />
      <BottomCtaLps />
      <Footer />
      <Floatingcta />
    </React.Fragment>
  );
};

export default HalamanKabLps;
