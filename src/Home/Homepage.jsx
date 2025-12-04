import React, { useEffect } from "react";
import ReactGA from "react-ga";
import { Helmet } from "react-helmet-async";
import Alumni from "../Components/Alumni/Alumni";
import Asalsekolah from "../Components/AsalSekolah/Asalsekolah";
import BestProgram from "../Components/BestProgram/Bestprogram";
import Bottombar from "../Components/BottomBar/Bottombar";
import Faq from "../Components/Faq/Faq";
import Floatingcta from "../Components/FloatingCta/Floatingcta";
import Footer from "../Components/Footer/Footer";
import Keunggulan from "../Components/Keunggulan/Keunggulan";
import Masterteacher from "../Components/MasterTeacher/Masterteacher";
import Navbar from "../Components/Navbar/Navbar";
import PaketBelajarSnbtNew from "../Components/PaketBelajar/PaketBelajarSnbt/PaketBelajarSnbtNew";
import ProgramBelajarLps from "../Components/ProgramBelajarLps/ProgramBelajarLps";
import Slidertop from "../Components/SlideTop/Slidertop";
import Listkota from "../Components/Tab/Listkota";
import TopPromo from "../Components/TopPromo/TopPromo";
import Video from "../Components/Video/Video";
import VisiMisiLps from "../Components/VisiMisiLps/VisiMisiLps";
import Voucer from "../Components/Voucer/Voucer";
// import LolosPtn from "../Program/BimbelSnbt/LolosPtn/LolosPtn";
// import GaleriKegiatan from "../Program/BimbelSupercamp/GaleriKegiatan/GaleriKegiatan";
import "./Homepage.css";
import PromoHomepage from "./PromoHomepage/PromoHomepage";

const Homepage = ({setProgress}) => {
  useEffect(() => {
    ReactGA.pageview(window.location.pathname);

    setProgress(60)
    setTimeout(() => {
      setProgress(100)
    }, 50)
  }, []);

  return (
    <React.Fragment>
      <Helmet>
        <meta
          charSet="utf-8"
          name="description"
          content="Les Privat & Bimbel UTBK SNBT Terbaik di Indonesia - Les Privat SBMPTN"
        />
        <title>
          Les Privat & Bimbel UTBK SNBT Terbaik di Indonesia - Edumatrix
          Indonesia
        </title>
        <link rel="canonical" href="
https://bimbelptn.lesprivatmasukptn.com/" />
      </Helmet>
      {/* <PreLoader /> */}
      <TopPromo />
      <Navbar />
      <div className="container-all">
        <Slidertop />
        <BestProgram />
        <LolosPtn />
        <VisiMisiLps />
        <ProgramBelajarLps />
        {/* <PaketBelajarSnbt /> */}
        <PaketBelajarSnbtNew />
        {/* <SectionSupercamp /> */}
        <GaleriKegiatan />
        <Video />
        <Voucer />
        {/* <Testimoni /> */}
        <Keunggulan />
        {/* <InfoCamp /> */}
        <Masterteacher />
        {/* <SuccessStory /> */}
        <Alumni />
        {/* <Liputan /> */}
        <Listkota />
        <Faq />
        <Asalsekolah />
        <PromoHomepage />
      </div>
      <Footer />
      <Bottombar />
      <Floatingcta />
    </React.Fragment>
  );
};

export default Homepage;
