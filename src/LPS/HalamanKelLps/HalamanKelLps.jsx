import React, { useEffect, useMemo, useState } from "react";
import NavbarLps from "../ComponentLps/NavbarLps/NavbarLps";
import JumbotronLps from "../ComponentLps/JumbotronLps/JumbotronLps";
import GalleryLps from "../ComponentLps/GalleryLps/GalleryLps";
import BenefitScLps from "../ComponentLps/BenefitScLps/BenefitScLps";
import KerjasamaHotel from "../ComponentLps/KerjasamaHotel/KerjasamaHotel";
import LulusanLps from "../ComponentLps/LulusanLps/LulusanLps";
import AlumniKedokteranLps from "../ComponentLps/AlumniKedokteranLps/AlumniKedokteranLps";
import AlumniPtnLps from "../ComponentLps/AlumniPtnLps/AlumniPtnLps";
import TargetBelajarLps from "../ComponentLps/TargetBelajarLps/TargetBelajarLps";
import FasilitasScLps from "../ComponentLps/FasilitasScLps/FasilitasScLps";
import PaketSupercampLps from "../ComponentLps/PaketSupercamp/PaketSupercampLps";
import WaktuPelaksanaanSc from "../ComponentLps/WaktuPelaksanaanSc/WaktuPelaksanaanSc";
import VenueScLps from "../ComponentLps/VenueScLps/VenueScLps";
import JadwalKegiatanScLps from "../ComponentLps/JadwalKegiatanScLps/JadwalKegiatanScLps";
import KegiatanScLps from "../ComponentLps/KegiatanScLps/KegiatanScLps";
import SlideCtaLps from "../ComponentLps/SlideCtaLps/SlideCtaLps";
import VideoScLps from "../ComponentLps/VideoScLps/VideoScLps";
import TutorLpsSc from "../ComponentLps/TutorLpsSc/TutorLpsSc";
import TestimoniLps from "../ComponentLps/TestimoniLps/TestimoniLps";
import ListkotaLps from "../ComponentLps/ListKotaLps/ListKotaLps";
import FaqScLps from "../ComponentLps/FaqScLps/FaqScLps";
import Floatingcta from "../../Components/FloatingCta/Floatingcta";
import { useLocation, useParams } from "react-router-dom";
import axios from "axios";
import ListKabLps from "../ComponentLps/ListKotaLps/ListKabLps";
import Footer from "../../Components/Footer/Footer";
import BottomCtaLps from "../ComponentLps/BottomCtaLps/BottomCtaLps";
import { Helmet } from "react-helmet-async";
import PaketBelajarSnbtNew from "../../Components/PaketBelajar/PaketBelajarSnbt/PaketBelajarSnbtNew";
import ListAlumni from "../../Components/ListAlumni/ListAlumni";
import TestimoniLps2 from "../ComponentLps/TestimoniLps2/TestimoniLps2";

const HalamanKelLps = () => {
  const { id, kelSlug } = useParams();
  const [kelurahan, setKelurahan] = useState([]);

  function useQuery() {
    const { search } = useLocation();
    return useMemo(() => new URLSearchParams(search), [search]);
  }

  const query = useQuery();
  const axiosJWT = axios.create();

  useEffect(() => {
    const getKelurahan = async () => {
      const response = await axiosJWT.get(
        `https://apilps.edusmart-indonesia.com/kelurahankec/${kelSlug}`,
        {
          headers: {
            Authorization: `Bearer`,
          },
        }
      );
      setKelurahan(response.data);
    };
    getKelurahan(kelSlug);
  }, [kelSlug, query]);

  return (
    <React.Fragment>
      <Helmet>
        <meta
          charSet="utf-8"
          name="description"
          content="Bimbel Les Privat & Supercamp UTBK SNBT Undip Unair Unpad UB Udayana Simak UI CBT UGM & UM PTN Online & Guru Datang ke Rumah"
        />
        <title>
          Bimbel Les Privat & Supercamp UTBK SNBT di {`${kelurahan.kelurahan}`}{" "}
          Undip Unair Unpad UB Udayana Simak UI CBT UGM & UM PTN
        </title>
        <link
          rel="canonical"
          href={`
https://bimbelptn.lesprivatmasukptn.com/bimbingan-privat-supercamp-utbk-snbt/${kelurahan.slug}`}
        />
      </Helmet>
      <NavbarLps />
      <JumbotronLps />
      <div className="parent-text-seo-lps">
        <h1 className="text-seo-lps">
          Bimbel Les Privat & Supercamp UTBK SNBT di {kelurahan.kelurahan}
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
      {/* <ListKabLps /> */}
      <FaqScLps />
      <BottomCtaLps />
      <Footer />
      <Floatingcta />
    </React.Fragment>
  );
};

export default HalamanKelLps;
