import React from "react";
import homeimg from "../../src/assets/avataaars.svg";
import "./Home.css";
export default function Home() {
  return (
    <div className="page-color d-flex flex-column justify-content-center align-items-center min-vh-100">
      <img className="home-img" src={homeimg} alt="homeimg" />
      <h1 className="pt-5 text-white">START FRAMEWORK</h1>
      <div className="d-flex  justify-content-center align-items-center py-3">
        <div className="empty-div me-4"></div>
        <i className="fa fa-star text-white"></i>
        <div className="empty-div ms-4"></div>
      </div>
      <p className="text-white">Graphic Artist - Web Designer - Illustrator</p>
    </div>
  );
}
