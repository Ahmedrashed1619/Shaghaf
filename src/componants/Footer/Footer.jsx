import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { langContext } from "../../componants/Context/store";
import imgLogo from "../../images/Home/logo.png";
import $ from "jquery";

export default function Footer() {
  let { isEng } = useContext(langContext);

  const scrollTop = () => {
    $("html , body").animate({ scrollTop: 0 }, 300);
  };

  const navigateLinks = [
    {
      path: "home",
      class: "home",
      nameEn: "Home",
      nameAr: "الرئيسية",
    },
    {
      path: "about",
      class: "about",
      nameEn: "About",
      nameAr: "من نحـن",
    },
  ];

  const supportLinks = [
    {
      path: "gallery",
      class: "gallery",
      nameEn: "Gallery",
      nameAr: "المعرض",
    },
    {
      path: "contact",
      class: "contact",
      nameEn: "Contact Us",
      nameAr: "تواصل معنـا",
    },
    {
      path: "terms-conditions",
      class: "terms-conditions",
      nameEn: "Terms & Conditions",
      nameAr: "الشروط والأحكام",
    },
  ];

  return (
    <>
      <footer
        id="footer"
        className="footer py-4 bg-black position-relative"
        dir={isEng ? "ltr" : "rtl"}
      >
        <span
          id="btnTopFooter"
          onClick={scrollTop}
          className={`position-absolute top-0 end-0 translate-middle main-bg rounded-circle`}
          style={{ cursor: "pointer" }}
        >
          <i className="fa-solid fa-chevron-up fs-3 p-3 text-white rounded-circle shadow-lg"></i>
        </span>
        <div className="container">
          <div className="row justify-content-lg-start justify-content-center gy-5 gy-lg-0 gx-lg-3 gx-0">
            <div className="col-lg-5 col-11">
              <div className="logo-footer">
                <div className="cont-imgFooter">
                  <img src={imgLogo} alt="logo" />
                </div>
                <p style={{ width: "90%" }}>
                  Passion for Creativity Carpentry Workshop is a workshop
                  specialized in high-quality and creative woodwork.
                </p>
              </div>
            </div>

            <div className="col-lg-7 col-11">
              <div className="row gy-4 gx-0">
                <div className="col-md-5 col-6">
                  <div className="navigate mt-lg-5">
                    <h4 className="mb-4">
                      {isEng ? "Navigation" : "روابط هامه"}
                    </h4>
                    {navigateLinks.map((link, i) => (
                      <NavLink
                        key={i}
                        to={`${link.path}`}
                        className={`nav-link ${link.class}`}
                      >
                        {isEng ? link.nameEn : link.nameAr}
                      </NavLink>
                    ))}
                    {supportLinks.map((link, i) => (
                      <NavLink
                        key={i}
                        to={`${link.path}`}
                        className={`nav-link ${link.class}`}
                      >
                        {isEng ? link.nameEn : link.nameAr}
                      </NavLink>
                    ))}
                  </div>
                </div>
                {/* <div className="col-md-4 col-6">
                                    <div className="navigate mt-lg-5">
                                        <div className="navigate mt-lg-5">
                                            <h5 className='mb-4'>{isEng ? 'Support' : 'روابط الدعم'}</h5>
                                            {supportLinks.map((link , i) => (
                                                <NavLink key={i} to={`${link.path}`} className={`nav-link ${link.class}`}>{isEng ? link.nameEn : link.nameAr}</NavLink>
                                            ))}
                                        </div>
                                    </div>
                                </div> */}
                <div className="col-md-7">
                  <div className="links-foot d-flex justify-content-center flex-column">
                    <div className="navigate mt-lg-5">
                      <h4 className="mb-4">
                        {isEng ? "Contact us" : "تواصــل معنـــا"}
                      </h4>
                      <div className="d-flex justify-content-start align-items-center mb-3 position-relative">
                        <div class="tooltiptext first-item">الموقع الجغرافي</div>
                        <span className={`${isEng ? "me-3" : "ms-3"}`}>
                          <i className="fa-solid fa-location-dot"></i>
                        </span>
                        <a
                          rel="noopener noreferrer"
                          target="_blank"
                          className="mb-0 location"
                          href="https://www.google.com/maps/place/%D8%B4%D8%BA%D9%81+%D8%A7%D9%84%D8%A7%D8%A8%D8%AF%D8%A7%D8%B9+%D9%84%D9%84%D9%86%D8%AC%D8%A7%D8%B1%D8%A9%E2%80%AD/@25.357139,55.628606,17z/data=!4m6!3m5!1s0x3ef5f3001c3059b1:0x4d18dc96889083f4!8m2!3d25.357139!4d55.628606!16s%2Fg%2F11w8lyf3cl?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                        >
                          {isEng
                            ? "9J5H+27M - Al Sajaah - Emirates Industrial City - Sharjah - United Arab Emirates"
                            : "مكتب الرياض: 8491 طريق انس بن مالك تقاطع طريق عثمان بن عفان النرجس - الرياض - المملكة العربية السعودية."}
                        </a>
                      </div>
                      <div className="d-flex justify-content-start align-items-center mb-3 position-relative">
                        <div class="tooltiptext">صندوق البريد</div>
                        <span className={`${isEng ? "me-3" : "ms-3"}`}>
                          <i class="fa-solid fa-people-carry-box"></i>
                        </span>
                        <div
                          // rel="noopener noreferrer"
                          // target="_blank"
                          className="mb-0 text-white"
                          // href="tel:067152204"
                        >
                          {isEng ? "6705" : "4403 002 92 966+ "}
                        </div>
                      </div>
                      <div className="d-flex justify-content-start align-items-center mb-3 position-relative">
                        <div class="tooltiptext">الفاكس</div>
                        <span className={`${isEng ? "me-3" : "ms-3"}`}>
                          <i class="fa-solid fa-fax"></i>
                        </span>
                        <div
                          // rel="noopener noreferrer"
                          // target="_blank"
                          className="mb-0 text-white"
                          // href="tel:067152204"
                        >
                          {isEng ? " 067152204" : "4403 002 92 966+ "}
                        </div>
                      </div>
                      <div className="d-flex justify-content-start align-items-center mb-3 position-relative">
                        <div class="tooltiptext">التليفون</div>
                        <span className={`${isEng ? "me-3" : "ms-3"}`}>
                          <i className="fa-solid fa-blender-phone"></i>
                        </span>
                        <a
                          rel="noopener noreferrer"
                          target="_blank"
                          className="mb-0"
                          href="tel:067152204"
                        >
                          {isEng ? " 067152204" : "4403 002 92 966+ "}
                        </a>
                      </div>
                      <div className="d-flex justify-content-start align-items-center mb-3 position-relative">
                        <div class="tooltiptext">الهاتف المتحرك</div>
                        <span className={`${isEng ? "me-3" : "ms-3"}`}>
                          <i className="fa-solid fa-phone"></i>
                        </span>
                        <a
                          rel="noopener noreferrer"
                          target="_blank"
                          className="mb-0"
                          href="tel:0586873870"
                        >
                          {isEng ? " 0586873870" : "4403 002 92 966+ "}
                        </a>
                      </div>
                      <div className="d-flex justify-content-start align-items-center mb-0 position-relative">
                        <div class="tooltiptext">البريد الإلكتروني</div>
                        <span className={`${isEng ? "me-3" : "ms-3"}`}>
                          <i className="fa-solid fa-envelope"></i>
                        </span>
                        <a
                          rel="noopener noreferrer"
                          target="_blank"
                          className="mb-0"
                          href="mailto: info@shaghafalibdaa.com"
                        >
                          info@shaghafalibdaa.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              width: "100%",
              height: "1px",
              backgroundColor: "rgba(238, 238, 238, 0.75)",
              marginBlock: "1.25rem",
            }}
          ></div>

          <div className="copyright row d-flex justify-content-center align-items-center gx-md-4 gx-0 gy-3 gy-md-4">
            <div className="col-lg-8 col-md-7">
              <h6 className="mb-md-0 mb-2">
                Copyright © 2024 <span>Shaghaf</span> All rights reserved.
              </h6>
            </div>
            <div className="col-lg-4 col-md-5">
              <div className="social-media">
                <a
                  href="https://instagram.com/shaghaf_al_ibdaa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a
                  href="https://wa.me/0586873870"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-whatsapp"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
