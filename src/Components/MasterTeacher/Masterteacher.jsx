import React, { useEffect, useMemo, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import "./Masterteacher.css";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faQuoteLeft,
  faStar,
  faUniversity,
} from "@fortawesome/free-solid-svg-icons";
import { useLocation, useParams } from "react-router-dom";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
    slidesToSlide: 1, // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1024, min: 768 },
    items: 2,
    slidesToSlide: 1, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 896, min: 414 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 667, min: 375 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 740, min: 360 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 882, min: 344 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
};

const Masterteacher = () => {
  const [guru, setGuru] = useState([]);
  const [tags, setTags] = useState([]);
  const { id } = useParams();

  function useQuery() {
    const { search } = useLocation();

    return useMemo(() => new URLSearchParams(search), [search]);
  }

  const query = useQuery();
  const axiosJWT = axios.create();

  useEffect(() => {
    fetchGuru();
    fetchTags();
  }, [id]);

  const fetchGuru = () => {
    fetch(`https://apilps.edusmart-indonesia.com/guru?&tags=${tags}`)
      .then((res) => res.json())
      .then((data) => {
        setGuru(data);
      });
  };

  const fetchTags = () => {
    fetch(`https://apilps.edusmart-indonesia.com/tags`)
      .then((res) => res.json())
      .then((data) => {
        setTags(data);
      });
  };

  const handleTags = (tags) => {
    fetch(`https://apilps.edusmart-indonesia.com/guru?limit=10&tags=${tags}`)
      .then((res) => res.json())
      .then((data) => {
        setGuru(data);
        data;
      });
  };

  return (
    <div className="parent-slider-tutor">
      <h1 className="title-tutor">PROFIL TUTOR LPS</h1>
      <p className="desk-tutor">
        Tim pengajar LPS terdiri dari para profesional berpengalaman, termasuk
        dosen, asisten dosen, guru, serta mahasiswa unggulan dan alumni dari
        universitas ternama seperti UI, UGM, ITB, IPB, STAN, STIS, UNJ, SSE,
        UIN, dan institusi pendidikan terbaik lainnya.Setiap tutor telah melalui
        proses seleksi yang ketat, pelatihan, dan diarahkan untuk mengajar
        sesuai bidang spesialisasi masing-masing.
      </p>
      <div className="parent">
        <Carousel
          responsive={responsive}
          autoPlay={true}
          swipeable={true}
          draggable={true}
          showDots={false}
          infinite={true}
          partialVisible={false}
          dotListClass="custom-dot-list-style"
        >
          {guru.map((item, index) => {
            return (
              <div className="slider" key={index}>
                <img
                  className="background-tutor"
                  src={
                    "https://apilps.edusmart-indonesia.com/images/" +
                    item.image2
                  }
                  alt="asdasd"
                />
                {/* <div className="card-master-teacher">
                  <div className="content-tutor">
                    <h1 className="judul-tutor">{item.topTitle}</h1>
                    <div className="child-content-tutor">
                      <img
                        className="foto-tutor"
                        src={"https://apilps.edusmart-indonesia.com/images/" + item.image}
                        alt="Bimbel Privat TK SD SMP SMA Terbaik - Les Privat SBMPTN"
                      />
                      <div>
                        <p>{item.name}</p>
                        <p>{item.deskripsi}</p>
                      </div>
                    </div>
                    <div className="ratting-tutor">
                      <img
                        className="star-5"
                        src="https://static.vecteezy.com/system/resources/previews/003/355/389/original/five-5-star-rank-sign-illustration-free-vector.jpg"
                        alt="Bimbel Privat TK SD SMP SMA Terbaik - Les Privat SBMPTN"
                      />
                      <span>5.0</span>
                    </div>
                    <div className="univ-tutor">
                      <FontAwesomeIcon icon={faUniversity} />
                      <h1 className="desk-tutor">{item.universitas}</h1>
                    </div>
                  </div>
                </div> */}
              </div>
            );
          })}
        </Carousel>
      </div>
    </div>
  );
};

export default Masterteacher;

// import React from "react";
// import "./Masterteacher.css";
// import fotoMasterTeacher from "../../assets/master_teacher/guru_bimbel_privat_snbt_terbaik.jpg";

// const Masterteacher = () => {
//   return (
//     <div className="parent-master-teacher-new">
//       <img className="img-master-teacher-new" src={fotoMasterTeacher} alt="Bimbel UTBK SNBT" />
//     </div>
//   );
// };

// export default Masterteacher;
