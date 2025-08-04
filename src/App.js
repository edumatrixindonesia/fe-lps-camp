import { useEffect, useState } from "react";
import ReactGA from "react-ga";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";
import "./App.css";
import Homepage from "./Home/Homepage";
import HalamanKabLps from "./LPS/HalamanKabLps/HalamanKabLps";
import HalamanKecLps from "./LPS/HalamanKecLps/HalamanKecLps";
import HalamanKelLps from "./LPS/HalamanKelLps/HalamanKelLps";
import HalamanKotaLps from "./LPS/HalamanKotaLps/HalamanKotaLps";
import HomepageLps from "./LPS/HomepageLps/HomepageLps";
import { Registrasi } from "./LPS/ComponentLps/Registrasi/Registrasi";
import HalamanPtn from "./LPS/HalamanPtn/HalamanPtn";
import HalamanKotaPtn from "./LPS/HalamanPtn/HalamanKotaPtn";
import HalamanKabPtn from "./LPS/HalamanPtn/HalamanKabPtn";
import HalamanKecPtn from "./LPS/HalamanPtn/HalamanKecPtn";
import HalamanKelPtn from "./LPS/HalamanPtn/HalamanKelPtn";
import HalamanKedokteran from "./LPS/HalamanKedokteran/HalamanKedokteran";
import HalamanKotaKedokteran from "./LPS/HalamanKedokteran/HalamanKotaKedokteran";
import HalamanKabKedokteran from "./LPS/HalamanKedokteran/HalamanKabKedokteran";
import HalamanKecKedokteran from "./LPS/HalamanKedokteran/HalamanKecKedokteran";
import HalamanKelKedokteran from "./LPS/HalamanKedokteran/HalamanKelKedokteran";
import HalamanSimakUi from "./LPS/HalamanSimakUi/HalamanSimakUi";
import HalamanKotaSimakUi from "./LPS/HalamanSimakUi/HalamanKotaSimakUi";
import HalamanKabSimakUi from "./LPS/HalamanSimakUi/HalamanKabSimakUi";
import HalamanKecSimakUi from "./LPS/HalamanSimakUi/HalamanKecSimakUi";
import HalamanKelSimakUi from "./LPS/HalamanSimakUi/HalamanKelSimakUi";
import HalamanCbtUgm from "./LPS/HalamanCbtUgm/HalamanCbtUgm";
import HalamanKotaCbtUgm from "./LPS/HalamanCbtUgm/HalamanKotaCbtUgm";
import HalamanKabCbtUgm from "./LPS/HalamanCbtUgm/HalamanKabCbtUgm";
import HalamanKecCbtUgm from "./LPS/HalamanCbtUgm/HalamanKecCbtUgm";
import HalamanKelCbtUgm from "./LPS/HalamanCbtUgm/HalamanKelCbtUgm";
import HalamanIupUgm from "./LPS/HalamanIupUgm/HalamanIupUgm";
import HalamanKotaIupUgm from "./LPS/HalamanIupUgm/HalamanKotaIupUgm";
import HalamanKabIupUgm from "./LPS/HalamanIupUgm/HalamanKabIupUgm";
import HalamanKecIupUgm from "./LPS/HalamanIupUgm/HalamanKecIupUgm";
import HalamanKelIupUgm from "./LPS/HalamanIupUgm/HalamanKelIupUgm";

const TRACKING_ID = "G-NZRFMBB12N";
ReactGA.initialize(TRACKING_ID)

function App() {
  const [progress, setProgress] = useState(0)

  const ScrollToTop = () => {
    const location = useLocation();
  
    useEffect(() => {
      window.scrollTo(0, 0); // Scroll to the top of the page
    }, [location]);
  
    return null;
  };

  return (
    <BrowserRouter>
    <ScrollToTop />
    <LoadingBar
        color="white"
        progress={progress}
        onLoaderFinished={() => setProgress(0)}
      />
      <Routes>
        <Route exact path="/" element={<HomepageLps setProgress = {setProgress} />}></Route>
        <Route exact path="/registrasi" element={<Registrasi setProgress = {setProgress} />}></Route>

        <Route exact path="*" element={<HomepageLps setProgress = {setProgress} />}></Route>

        {/* SUPERCAMP LPS */}
        <Route exact path="/bimbel-privat-supercamp-utbk-snbt/:id" element={<HalamanKotaLps />}></Route>
        <Route exact path="/les-privat-supercamp-utbk-snbt/:id" element={<HalamanKabLps />}></Route>
        <Route exact path="/guru-privat-supercamp-utbk-snbt/:kecSlug" element={<HalamanKecLps />}></Route>
        <Route exact path="/bimbingan-privat-supercamp-utbk-snbt/:kelSlug" element={<HalamanKelLps />}></Route>

        {/* HALAMAN PROGRAM MASUK PTN */}
        <Route exact path="/bimbel-masuk-ptn" element={<HalamanPtn />}></Route>
        {/* KOTA */}
        <Route exact path="/les-privat-masuk-ptn/:id" element={<HalamanKotaPtn />}></Route>
        {/* KAB */}
        <Route exact path="/bimbel-les-privat-masuk-ptn/:id" element={<HalamanKabPtn />}></Route>
        {/* KEC */}
        <Route exact path="/bimbingan-masuk-ptn/:kecSlug" element={<HalamanKecPtn />}></Route>
        {/* KEL */}
        <Route exact path="/guru-bimbel-masuk-ptn/:kelSlug" element={<HalamanKelPtn />}></Route>

        {/* HALAMAN PROGRAM KEDOKTERAN */}
        <Route exact path="/bimbel-masuk-kedokteran" element={<HalamanKedokteran />}></Route>
        {/* KOTA */}
        <Route exact path="/les-privat-masuk-kedokteran/:id" element={<HalamanKotaKedokteran />}></Route>
        {/* KAB */}
        <Route exact path="/bimbingan-masuk-kedokteran/:id" element={<HalamanKabKedokteran />}></Route>
        {/* KEC */}
        <Route exact path="/bimbel-les-privat-masuk-kedokteran/:kecSlug" element={<HalamanKecKedokteran />}></Route>
        {/* KEL */}
        <Route exact path="/guru-les-privat-masuk-kedokteran/:kelSlug" element={<HalamanKelKedokteran />}></Route>

        {/* HALAMAN PROGRAM SIMAK UI */}
        <Route exact path="/bimbel-simak-ui" element={<HalamanSimakUi />}></Route>
        {/* KOTA */}
        <Route exact path="/les-privat-simak-ui/:id" element={<HalamanKotaSimakUi />}></Route>
        {/* KAB */}
        <Route exact path="/bimbel-privat-simak-ui/:id" element={<HalamanKabSimakUi />}></Route>
        {/* KEC */}
        <Route exact path="/bimbingan-simak-ui/:kecSlug" element={<HalamanKecSimakUi />}></Route>
        {/* KEL */}
        <Route exact path="/guru-les-privat-simak-ui/:kelSlug" element={<HalamanKelSimakUi />}></Route>

        {/* HALAMAN PROGRAM CBT UGM */}
        <Route exact path="/bimbel-cbt-ugm" element={<HalamanCbtUgm />}></Route>
        {/* KOTA */}
        <Route exact path="/les-privat-cbt-ugm/:id" element={<HalamanKotaCbtUgm />}></Route>
        {/* KAB */}
        <Route exact path="/bimbel-privat-cbt-ugm/:id" element={<HalamanKabCbtUgm />}></Route>
        {/* KEC */}
        <Route exact path="/bimbingan-privat-cbt-ugm/:kecSlug" element={<HalamanKecCbtUgm />}></Route>
        {/* KEL */}
        <Route exact path="/guru-les-privat-cbt-ugm/:kelSlug" element={<HalamanKelCbtUgm />}></Route>

        {/* HALAMAN PROGRAM IUP UGM */}
        <Route exact path="/bimbel-iup-ugm" element={<HalamanIupUgm />}></Route>
        {/* KOTA */}
        <Route exact path="/bimbel-privat-iup-ugm/:id" element={<HalamanKotaIupUgm />}></Route>
        {/* KAB */}
        <Route exact path="/les-privat-iup-ugm/:id" element={<HalamanKabIupUgm />}></Route>
        {/* KEC */}
        <Route exact path="/bimbel-les-privat-iup-ugm/:kecSlug" element={<HalamanKecIupUgm />}></Route>
        {/* KEL */}
        <Route exact path="/bimbingan-privat-iup-ugm/:kelSlug" element={<HalamanKelIupUgm />}></Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
