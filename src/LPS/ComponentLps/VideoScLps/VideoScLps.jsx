import React from "react";
import "./VideoScLps.css";

const VideoScLps = () => {
  return (
    <React.Fragment>
      <div className="parent-box-video-sc-lps">
        <h1 className="title-video-sc-lps">Sekilas Tentang Supercamp</h1>
        <div className="video-container">
          {/* <iframe
            className="video-tni-polri"
            width="1200"
            height="675"
            src="https://www.youtube.com/embed/gAdLrN511Ck"
            title="Ini dia! Motivasi dan kesan belajar para siswa kami"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe> */}

          <iframe
            className="video-tni-polri"
            width="1200"
            height="675"
            src="https://www.youtube.com/embed/E5FVSivR8-o?si=AkfXV50KwvNToIxS"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </React.Fragment>
  );
};

export default VideoScLps;
