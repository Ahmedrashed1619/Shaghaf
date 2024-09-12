import React, { useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { langContext } from "../../componants/Context/store";
import imgTop from "../../images/Home/imgtop.jpg";
import imgTop1 from "../../images/Home/imgtop (1).jpg";
import imgTop2 from "../../images/Home/imgtop (2).jpg";
import imgTop3 from "../../images/Home/imgtop (3).jpg";
import imgTop4 from "../../images/Home/imgtop (4).jpg";
import imgTop5 from "../../images/Home/imgtop (5).jpg";
import imgTop16 from "../../images/Home/imgtop (6).jpg";
import imgTop6 from "../../images/Gallery/living (10).jpg";
import imgTop7 from "../../images/Home/img2.jpg";
import imgTop8 from "../../images/Home/img3.jpg";
import imgTop9 from "../../images/Home/img4.jpg";
import imgTop10 from "../../images/Home/img5 (2).jpg";
import imgTop11 from "../../images/Home/img6.jpg";
import imgTop13 from "../../images/Gallery//bed (4).jpg";
import imgTop14 from "../../images/Gallery/bed (5).jpg";
import imgTop15 from "../../images/Gallery/living (6).jpg";
import imgAboutHome from "../../images/Home/img5.jpg";
import { BsArrowRight, BsArrowLeft } from "react-icons/bs";
import WOW from "wowjs";
import $ from "jquery";

export default function Home() {
  let { isEng } = useContext(langContext);

  useEffect(() => {
    $(".home").addClass("active");
    return () => {
      $(".home").removeClass("active");
    };
  }, []);

  useEffect(() => {
    $("html , body").animate({ scrollTop: 0 }, 200);
  }, []);

  useEffect(() => {
    new WOW.WOW({
      live: false
    }).init();
  }, []);

  let state = {
    0: "fadeInLeft",
    1: "fadeInUp",
    2: "fadeInDown",
    3: "fadeInRight",
    4: "fadeInLeft",
    5: "fadeInUp",
    6: "fadeInDown",
    7: "fadeInRight",
    8: "fadeInLeft",
    9: "fadeInUp",
    10: "fadeInDown",
    11: "fadeInRight",
    12: "fadeInLeft",
    13: "fadeInUp",
    14: "fadeInDown",
    15: "fadeInRight",
  };

  let del = {
    0: "0.4",
    1: "0.8",
    2: "1.2",
    3: "1.6",
    4: "2",
    5: "2.4",
    6: "2.8",
    7: "3.2",
    8: "3.6",
    9: "4",
    10: "4.4",
    11: "4.8",
    12: "5.2",
    13: "5.6",
    14: "6",
    15: "6.4",
  };

  const galleryImgs = [
    {
      img: imgTop13,
    },
    {
      img: imgTop1,
    },
    {
      img: imgTop2,
    },
    {
      img: imgTop3,
    },
    {
      img: imgTop14,
    },
    {
      img: imgTop15,
    },
    {
      img: imgTop6,
    },
    {
      img: imgTop7,
    },
    {
      img: imgTop8,
    },
    {
      img: imgTop9,
    },
    {
      img: imgTop10,
    },
    {
      img: imgTop11,
    },
  ];

  return (
    <>
      {/* top */}
      <header id="home" className="home" dir={isEng ? "ltr" : "rtl"}>
        <div
          id="carouselExampleCaptions"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="3"
              aria-label="Slide 4"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="4"
              aria-label="Slide 5"
            ></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active" data-bs-interval="6000">
              <img
                src={imgTop}
                className="d-block w-100"
                alt="product-img"
                loading="lazy"
              />
            </div>
            <div className="carousel-item" data-bs-interval="6000">
              <img
                src={imgTop16}
                className="d-block w-100"
                alt="product-img"
                loading="lazy"
              />
            </div>
            <div className="carousel-item" data-bs-interval="6000">
              <img
                src={imgTop2}
                className="d-block w-100"
                alt="product-img"
                loading="lazy"
              />
            </div>
            <div className="carousel-item" data-bs-interval="6000">
              <img
                src={imgTop4}
                className="d-block w-100"
                alt="product-img"
                loading="lazy"
              />
            </div>
            <div className="carousel-item" data-bs-interval="6000">
              <img
                src={imgTop5}
                className="d-block w-100"
                alt="product-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </header>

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
                  className="mb-4 py-1 wow fadeIn"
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
                <Link to="../about" className={`main-color fw-bold`}>
                  {isEng ? (
                    <>
                      Learn More <BsArrowRight className="main-color ms-1" />{" "}
                    </>
                  ) : (
                    <>
                      تعلـم المزيـد <BsArrowLeft className="main-color me-1" />
                    </>
                  )}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* gallery-home */}
      <section className="py-5" dir={isEng ? "ltr" : "rtl"}>
        <div className="container">
          <div className="row gy-4 d-flex justify-content-center align-items-center">
            <div className="col-10">
              <div
                className="main-title text-center wow fadeInDownBig"
                data-wow-duration="2s"
                data-wow-delay="0.5s"
              >
                <h2 className="fw-bold fs-1 mb-2">
                  {isEng ? "Gallery" : "معرض الأعمال"}
                </h2>
                <p
                  className="mx-auto mb-0"
                  style={{ color: "#656565", lineHeight: "1.8" }}
                >
                  {isEng
                    ? "Shaghaf is here to help you to achieve your dreams"
                    : "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Deserunt, quaerat?"}
                </p>
              </div>
            </div>

            <div className="row gy-4 gx-xl-5 gx-lg-4 gx-md-3 gx-0 d-flex justify-content-center justify-content-lg-start align-items-center">
              {galleryImgs.map((port, i) => (
                <div key={i} className="col-lg-4 col-md-6 col-11">
                  <div
                    className={`port-item rounded-4 wow ${state[i]}`}
                    data-wow-duration="2s"
                    data-wow-delay={`${del[i]}`}
                  >
                    <img
                      src={port.img}
                      className="w-100 rounded-4"
                      alt="port"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              className="buttons text-center mt-5 wow fadeInUpBig"
              data-wow-duration="1.5s"
              data-wow-delay="0.5s"
            >
              <Link to="../gallery" className="btn second-btn px-5">
                {isEng ? "View Our Gallery" : "المزيـــد"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
