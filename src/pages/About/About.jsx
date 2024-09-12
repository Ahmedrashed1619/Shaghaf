import React, { useEffect, useContext } from "react";
import { langContext } from "../../componants/Context/store";
import WOW from "wowjs";
import $ from "jquery";
import HeaderSection from "../../componants/Header-Section";
import aboutImage from "../../images/About/top.jpg";
import imgAboutHome from "../../images/Gallery/living (10).jpg";
import vision from "../../images/Home/img4.jpg";
import mision from "../../images/Home/img3.jpg";
import value from "../../images/Home/img2.jpg";
import service from "../../images/Home/img5 (2).jpg";

export default function About() {
  let { isEng } = useContext(langContext);

  useEffect(() => {
    $("html , body").animate({ scrollTop: 0 }, 200);
  }, []);

  useEffect(() => {
    new WOW.WOW({
      live: false,
    }).init();
  }, []);

  return (
    <>
      {/* top */}
      <HeaderSection image={aboutImage} position={"center"} />

      {/* about */}
      <section className="about-home" dir={isEng ? "ltr" : "rtl"}>
        <div className="container">
          <div className="row gx-0 gx-lg-4 gy-4 gy-lg-0 d-flex justify-content-center align-items-center">
            <div className="col-lg-6 col-11">
              <div
                className="cont-img wow fadeInRight"
                data-wow-duration="2.5s"
              >
                <img
                  src={isEng ? imgAboutHome : imgAboutHome}
                  alt="co-workers"
                />
              </div>
            </div>
            <div className="col-lg-6 col-11">
              <div className="wow fadeInLeft" data-wow-duration="2.5s">
                <h2
                  className="text-black fw-bold mb-4 wow fadeInDownBig text-capitalize"
                  data-wow-duration="1.5s"
                  data-wow-delay="0.5s"
                >
                  {isEng ? "About us" : "من نحـن"}
                </h2>
                <p
                  className="mb-0 py-1 wow fadeIn"
                  style={{
                    color: "#656565",
                    fontWeight: "400",
                    width: "90%",
                    lineHeight: "1.8",
                  }}
                  data-wow-duration="1.5s"
                  data-wow-delay="1s"
                >
                  Passion for Creativity Carpentry Workshop is a workshop
                  specialized in high-quality and creative woodwork. The
                  workshop was founded by a group of specialized craftsmen who
                  possess a great passion for the art of carpentry and the
                  desire to provide the best products and services to customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="pb-5">
        <div
          className="main-title text-center py-4 mb-4 mx-auto wow fadeInDownBig"
          style={{ width: "85%" }}
          data-wow-duration="1.5s"
          data-wow-delay="0.5s"
        >
          <h2 className="fw-bold fs-1 mb-2">
            {isEng ? "Our Journey" : "رحلتنــا"}
          </h2>
          <p className="mx-auto mb-0" style={{ color: "#656565" }}>
            {isEng
              ? "Shaghaf is here to help you to achieve your dreams"
              : "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt, quaerat?"}
          </p>
        </div>

        <div className="container">
          <div
            className="row gy-4 gx-md-5 gx-0 mb-4 d-flex justify-content-center justify-content-md-start align-items-center wow fadeInLeft"
            data-wow-duration="2.5s"
            dir={isEng ? "ltr" : "rtl"}
          >
            <div className="col-md-4 col-11">
              <div className="img-journey">
                <img
                  src={isEng ? vision : vision}
                  alt="step"
                  className="w-100 rounded-2"
                />
              </div>
            </div>
            <div className="col-md-8 col-11">
              <div className={`title-journey position-relative`}>
                <div
                  className={`position-absolute main-color h1 ${
                    isEng ? "odd-number-en" : "odd-number-ar"
                  }`}
                  style={{ top: "-20px", opacity: "40%" }}
                >
                  1
                </div>
                <h3 className="mb-3 main-color" style={{ fontWeight: "600" }}>
                  {isEng ? "OUR VISION" : "الفكرة (مايـو 2022)"}
                </h3>
                <p
                  className="mx-auto mb-0"
                  style={{
                    color: "#656565",
                    fontWeight: "400",
                    lineHeight: "1.8",
                  }}
                >
                  {isEng
                    ? "At Passion for Carpentry, we strive to be the leader in the field of carpentry by providing unique and high-quality wood products that meet the needs and expectations of customers."
                    : "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt, quaerat?"}
                </p>
              </div>
            </div>
          </div>
          <div
            className="row gy-4 gx-md-5 gx-0 mb-4 d-flex justify-content-center justify-content-md-start align-items-center wow fadeInRight"
            data-wow-duration="2.5s"
            dir={isEng ? "rtl" : "ltr"}
          >
            <div className="col-md-4 col-11">
              <div className="img-journey">
                <img
                  src={isEng ? mision : mision}
                  alt="step"
                  className="w-100 rounded-2"
                />
              </div>
            </div>
            <div className="col-md-8 col-11">
              <div className={`title-journey position-relative`}>
                <div
                  className={`position-absolute main-color h1 ${
                    isEng ? "even-number-en" : "even-number-ar"
                  }`}
                  style={{ top: "-20px", opacity: "40%" }}
                >
                  2
                </div>
                <h3 className="mb-3 main-color" style={{ fontWeight: "600" }}>
                  {isEng ? "OUR MISSION" : "التأسيس (يوليو 2022)"}
                </h3>
                <p
                  className="mx-auto mb-0"
                  style={{
                    color: "#656565",
                    fontWeight: "400",
                    lineHeight: "1.8",
                  }}
                >
                  {isEng
                    ? "Providing the best innovative and practical wood designs, using the finest types of wood and the latest technologies in manufacturing, while adhering to the highest quality standards."
                    : "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt, quaerat?"}
                </p>
              </div>
            </div>
          </div>
          <div
            className="row gy-4 gx-md-5 gx-0 mb-4 d-flex justify-content-center justify-content-md-start align-items-center wow fadeInLeft"
            data-wow-duration="2.5s"
            dir={isEng ? "ltr" : "rtl"}
          >
            <div className="col-md-4 col-11">
              <div className="img-journey">
                <img
                  src={isEng ? value : value}
                  alt="step"
                  className="w-100 rounded-2"
                />
              </div>
            </div>
            <div className="col-md-8 col-11">
              <div className={`title-journey position-relative`}>
                <div
                  className={`position-absolute main-color h1 ${
                    isEng ? "odd-number-en" : "odd-number-ar"
                  }`}
                  style={{ top: "-20px", opacity: "40%" }}
                >
                  3
                </div>
                <h3 className="mb-3 main-color" style={{ fontWeight: "600" }}>
                  {isEng ? "OUR VALUES" : "إطلاق أول مشروع (نوفمبر 2022)"}
                </h3>
                <p
                  className="mx-auto mb-0"
                  style={{
                    color: "#656565",
                    fontWeight: "400",
                    lineHeight: "1.8",
                  }}
                >
                  <ul>
                    <li>
                      <strong>Quality</strong>: We use the finest wood and
                      materials to ensure long-lasting products.
                    </li>
                    <li>
                      <strong>Creativity</strong>: We believe that creativity is
                      the core of our work, and we are always working to create
                      new and distinctive designs.
                    </li>
                    <li>
                      <strong>Professionalism</strong>: We adhere to the highest
                      standards of professionalism at all stages of work, from
                      design to delivery.
                    </li>
                  </ul>
                </p>
              </div>
            </div>
          </div>
          <div
            className="row gy-4 gx-md-5 gx-0 mb-2 d-flex justify-content-center justify-content-md-start align-items-center wow fadeInRight"
            data-wow-duration="2.5s"
            dir={isEng ? "rtl" : "ltr"}
          >
            <div className="col-md-4 col-11">
              <div className="img-journey">
                <img
                  src={isEng ? service : service}
                  alt="step"
                  className="w-100 rounded-2"
                />
              </div>
            </div>
            <div className="col-md-8 col-11">
              <div className={`title-journey position-relative`}>
                <div
                  className={`position-absolute main-color h1 ${
                    isEng ? "even-number-en" : "even-number-ar"
                  }`}
                  style={{ top: "-20px", opacity: "40%" }}
                >
                  4
                </div>
                <h3 className="mb-3 main-color" style={{ fontWeight: "600" }}>
                  {isEng ? "OUR SERVICES" : "الحصــاد (ديسمبر 2022)"}
                </h3>
                <p
                  className="mx-auto mb-0"
                  style={{
                    color: "#656565",
                    fontWeight: "400",
                    lineHeight: "1.8",
                  }}
                >
                  <ul>
                    <li>
                      Design and manufacture of home and office furniture.
                    </li>
                    <li>
                      Implementation of customized wood projects according to
                      the customer's request.
                    </li>
                    <li>
                      Providing consultations on the design and selection of
                      suitable furniture.
                    </li>
                  </ul>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
