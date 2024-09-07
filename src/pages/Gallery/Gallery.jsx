import React, { useEffect , useContext } from 'react';
import { langContext } from '../../componants/Context/store';

import WOW from 'wowjs';
import $ from 'jquery';

import img1 from '../../images/Gallery/co (1).jpg';
import img2 from '../../images/Gallery/co (2).jpg';
import img5 from '../../images/Gallery/co (5).jpg';
import img6 from '../../images/Gallery/co (6).jpg';
import img7 from '../../images/Gallery/co (7).jpg';
import img8 from '../../images/Gallery/co (8).jpg';
import img9 from '../../images/Home/img3.jpg';
import img10 from '../../images/Gallery/bed (2).jpg';
import img12 from '../../images/Gallery/bed (3).jpg';
import img13 from '../../images/Gallery/bed (4).jpg';
import img14 from '../../images/Gallery/bed (5).jpg';
import img15 from '../../images/Gallery/bed (6).jpg';
import img16 from '../../images/Gallery/bed (7).jpg';
import img17 from '../../images/Gallery/bed (8).jpg';
import img18 from '../../images/Gallery/bed (9).jpg';
import img20 from '../../images/Gallery/bed (10).jpg';
import img21 from '../../images/Home/imgtop (1).jpg';
import img24 from '../../images/Gallery/living (3).jpg';
import img25 from '../../images/Gallery/living (4).jpg';
import img26 from '../../images/Gallery/living (5).jpg';
import img27 from '../../images/Gallery/living (6).jpg';
import img28 from '../../images/Gallery/living (7).jpg';
import img29 from '../../images/Gallery/living (8).jpg';
import img30 from '../../images/Gallery/living (9).jpg';
import img31 from '../../images/Gallery/living (10).jpg';
import img32 from '../../images/Gallery/living (11).jpg';
import img33 from '../../images/Gallery/living (12).jpg';
import img34 from '../../images/Gallery/living (13).jpg';
import img35 from '../../images/Gallery/living (14).jpg';
import img36 from '../../images/Gallery/living (15).jpg';
import img37 from '../../images/Gallery/living (16).jpg';

import HeaderSection from '../../componants/Header-Section';
import galleryImage from '../../images/Gallery/top4.jpg';


export default function Gallery() {

    let { isEng } = useContext(langContext);

    useEffect(() => {
        $('.gallery').addClass('active');
        return () => {
            $('.gallery').removeClass('active');
        }
    }, [])

    useEffect(() => {
        $('html , body').animate({ scrollTop: 0 }, 200);
    }, []);
    
    useEffect(() => {
        new WOW.WOW().init();
    }, []);

    const galleryImgs = [
        {img: img1, state: 'fadeInLeft'},
        {img: img2, state: 'fadeInUp'},
        {img: img5, state: 'fadeInLeft'},
        {img: img6, state: 'fadeInUp'},
        {img: img7, state: 'fadeInDown'},
        {img: img8, state: 'fadeInRight'},
        {img: img9, state: 'fadeInLeft'},
        {img: img10, state: 'fadeInUp'},
        {img: img12, state: 'fadeInRight'},
        {img: img13, state: 'fadeInLeft'},
        {img: img14, state: 'fadeInUp'},
        {img: img15, state: 'fadeInDown'},
        {img: img16, state: 'fadeInRight'},
        {img: img17, state: 'fadeInLeft'},
        {img: img18, state: 'fadeInUp'},
        {img: img20, state: 'fadeInRight'},
        {img: img21, state: 'fadeInLeft'},
        {img: img24, state: 'fadeInRight'},
        {img: img25, state: 'fadeInLeft'},
        {img: img26, state: 'fadeInUp'},
        {img: img27, state: 'fadeInDown'},
        {img: img28, state: 'fadeInRight'},
        {img: img29, state: 'fadeInLeft'},
        {img: img30, state: 'fadeInUp'},
        {img: img31, state: 'fadeInDown'},
        {img: img32, state: 'fadeInRight'},
        {img: img33, state: 'fadeInLeft'},
        {img: img34, state: 'fadeInUp'},
        {img: img35, state: 'fadeInDown'},
        {img: img36, state: 'fadeInRight'},
        {img: img37, state: 'fadeInLeft'},
    ]

    return (
        <>
            {/* top */}
            <HeaderSection image={galleryImage} />
            {/* Gallery */}
            <section className="py-5" dir={isEng ? 'ltr' : 'rtl'}>
                <div className="container">

                    <ul className="nav nav-pills justify-content-center mb-5" id="pills-tab" role="tablist">
                        <li className="nav-item" role="presentation">
                            <button className="nav-link active" id="pills-all-tab" data-bs-toggle="pill" data-bs-target="#pills-all" type="button" role="tab" aria-controls="pills-all" aria-selected="true">{isEng ? 'All' : 'الكل'}</button>
                        </li>
                        <li className="nav-item" role="presentation">
                            <button className="nav-link" id="pills-co-tab" data-bs-toggle="pill" data-bs-target="#pills-co" type="button" role="tab" aria-controls="pills-co" aria-selected="true">{isEng ? 'Team' : 'الكل'}</button>
                        </li>
                        <li className="nav-item" role="presentation">
                            <button className="nav-link" id="pills-bedrooms-tab" data-bs-toggle="pill" data-bs-target="#pills-bedrooms" type="button" role="tab" aria-controls="pills-bedrooms" aria-selected="false">{isEng ? 'Bedrooms' : 'الصــور'}</button>
                        </li>
                        <li className="nav-item" role="presentation">
                            <button className="nav-link" id="pills-livingrooms-tab" data-bs-toggle="pill" data-bs-target="#pills-livingrooms" type="button" role="tab" aria-controls="pills-livingrooms" aria-selected="false">{isEng ? 'Living Rooms' : 'الفيديوهـات'}</button>
                        </li>
                    </ul>

                    <div className="tab-content" id="pills-tabContent">
                        <div className="tab-pane fade show active" id="pills-all" role="tabpanel" aria-labelledby="pills-all-tab" tabIndex="0">
                            <div className="row gy-4 gx-0 gx-lg-5 gx-md-4 d-flex justify-content-center justify-content-lg-start align-items-center">
                                {galleryImgs.map(({img, state, del}, i) => (
                                    <div key={i} className="col-lg-4 col-md-6 col-11">
                                        <div className={`gallery-item rounded-4 wow`}>
                                            <img src={img} className='w-100 rounded-4' loading='lazy' style={{height: '300px'}} alt="gallery" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="tab-pane fade" id="pills-co" role="tabpanel" aria-labelledby="pills-co-tab" tabIndex="0">
                            <div className="row gy-4 gx-0 gx-lg-5 gx-md-4 d-flex justify-content-center justify-content-lg-start align-items-center">
                                {galleryImgs.slice(0,6).map(({img, state, del}, i) => (
                                    <div key={i} className="col-lg-4 col-md-6 col-11">
                                        <div className={`gallery-item rounded-4 wow`}>
                                            <img src={img} className='w-100 rounded-4' loading='lazy' style={{height: '300px'}} alt="gallery" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="tab-pane fade" id="pills-bedrooms" role="tabpanel" aria-labelledby="pills-bedrooms-tab" tabIndex="0">
                            <div className="row gy-4 gx-0 gx-lg-5 gx-md-4 d-flex justify-content-center justify-content-lg-start align-items-center">
                                {galleryImgs.slice(6,17).map(({img, state, del}, i) => (
                                    <div key={i} className="col-lg-4 col-md-6 col-11">
                                        <div className={`gallery-item rounded-4 wow`}>
                                            <img src={img} className='w-100 rounded-4' loading='lazy' style={{height: '300px'}} alt="gallery" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="tab-pane fade" id="pills-livingrooms" role="tabpanel" aria-labelledby="pills-livingrooms-tab" tabIndex="0">
                            <div className="row gy-4 gx-0 gx-lg-5 gx-md-4 d-flex justify-content-center justify-content-lg-start align-items-center">
                                {galleryImgs.slice(17, ).map(({img, state, del}, i) => (
                                    <div key={i} className="col-lg-4 col-md-6 col-11">
                                        <div className={`gallery-item rounded-4 wow`}>
                                            <img src={img} className='w-100 rounded-4' loading='lazy' style={{height: '300px'}} alt="gallery" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                
                </div>
            </section>
        </>
    )
}
