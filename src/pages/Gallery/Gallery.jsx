import React, { useEffect , useContext } from 'react';
import { langContext } from '../../componants/Context/store';

import WOW from 'wowjs';
import $ from 'jquery';

import img1 from '../../images/Gallery/co (1).jpg';
import img2 from '../../images/Gallery/co (2).jpg';
import img3 from '../../images/Gallery/co (3).jpg';
import img4 from '../../images/Gallery/co (4).jpg';
import img5 from '../../images/Gallery/co (5).jpg';
import img6 from '../../images/Gallery/co (6).jpg';
import img7 from '../../images/Gallery/co (7).jpg';
import img8 from '../../images/Gallery/co (8).jpg';
import img9 from '../../images/Home/img3.png';
import img10 from '../../images/Home/img7.png';
import img11 from '../../images/Gallery/bed (1).jpg';
import img12 from '../../images/Gallery/bed (2).jpg';
import img13 from '../../images/Gallery/bed (3).jpg';
import img14 from '../../images/Gallery/bed (4).jpg';
import img15 from '../../images/Gallery/bed (5).jpg';
import img16 from '../../images/Gallery/bed (6).jpg';
import img17 from '../../images/Gallery/bed (7).jpg';
import img18 from '../../images/Gallery/bed (8).jpg';
import img19 from '../../images/Gallery/bed (9).jpg';
import img20 from '../../images/Gallery/bed (10).jpg';
import img21 from '../../images/Home/imgtop (1).jpg';
import img22 from '../../images/Gallery/living (1).jpg';
import img23 from '../../images/Gallery/living (2).jpg';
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
        {img: img1},
        {img: img2},
        {img: img3},
        {img: img4},
        {img: img5},
        {img: img6},
        {img: img7},
        {img: img8},
        {img: img9},
        {img: img10},
        {img: img11},
        {img: img12},
        {img: img13},
        {img: img14},
        {img: img15},
        {img: img16},
        {img: img17},
        {img: img18},
        {img: img19},
        {img: img20},
        {img: img21},
        {img: img22},
        {img: img23},
        {img: img24},
        {img: img25},
        {img: img26},
        {img: img27},
        {img: img28},
        {img: img29},
        {img: img30},
        {img: img31},
        {img: img32},
        {img: img33},
        {img: img34},
        {img: img35},
        {img: img36},
        {img: img37}
    ]

    let state = {
        0: 'fadeInLeft',
        1: 'fadeInUp',
        2: 'fadeInDown',
        3: 'fadeInRight',
        4: 'fadeInLeft',
        5: 'fadeInUp',
        6: 'fadeInDown',
        7: 'fadeInRight',
        8: 'fadeInLeft',
        9: 'fadeInUp',
        10: 'fadeInDown',
        11: 'fadeInRight',
        12: 'fadeInLeft',
        13: 'fadeInUp',
        14: 'fadeInDown',
        15: 'fadeInRight',
        16: 'fadeInLeft',
        17: 'fadeInUp',
        18: 'fadeInDown',
        19: 'fadeInRight',
        20: 'fadeInLeft',
        21: 'fadeInUp',
        22: 'fadeInDown',
        23: 'fadeInRight',
        24: 'fadeInLeft',
        25: 'fadeInUp',
        26: 'fadeInDown',
        27: 'fadeInRight',
        28: 'fadeInLeft',
        29: 'fadeInUp',
        30: 'fadeInDown',
        31: 'fadeInRight',
        32: 'fadeInLeft',
        33: 'fadeInUp',
        34: 'fadeInDown',
        35: 'fadeInRight',
        36: 'fadeInLeft',
        37: 'fadeInUp',
        38: 'fadeInDown',
        39: 'fadeInRight',
    };
    
    let del = {
        0: '0.4',
        1: '0.8',
        2: '1.2',
        3: '1.6',
        4: '2',
        5: '2.4',
        6: '2.8',
        7: '3.2',
        8: '3.6',
        9: '4',
        10: '4.4',
        11: '4.8',
        12: '5.2',
        13: '5.6',
        14: '6',
        15: '6.4',
        16: '6.8',
        17: '7.2',
        18: '7.6',
        19: '8',
        20: '8.4',
        21: '8.8',
        22: '9.2',
        23: '9.6',
        24: '10',
        25: '10.4',
        26: '10.8',
        27: '11.2',
        28: '11.6',
        29: '12',
        30: '12.4',
        31: '12.8',
        32: '13.2',
        33: '13.6',
        34: '14',
        35: '14.4',
        36: '14.8',
        37: '15.2',
        38: '15.6',
        39: '16',
    };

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
                                {galleryImgs.map((port , i) => (
                                    <div key={i} className="col-lg-4 col-md-6 col-11">
                                        <div className={`gallery-item rounded-4 position-relative wow ${state[i]}`} data-wow-duration="1.5s" data-wow-delay={`${del[i]}`}>
                                            <img src={port.img} className='w-100 rounded-4' loading='lazy' style={{height: '300px'}} alt="gallery" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="tab-pane fade" id="pills-co" role="tabpanel" aria-labelledby="pills-co-tab" tabIndex="0">
                            <div className="row gy-4 gx-0 gx-lg-5 gx-md-4 d-flex justify-content-center justify-content-lg-start align-items-center">
                                {galleryImgs.slice(0,10).map((port , i) => (
                                    <div key={i} className="col-lg-4 col-md-6 col-11">
                                        <div className={`gallery-item rounded-4 position-relative wow ${state[i]}`} data-wow-duration="1.5s" data-wow-delay={`${del[i]}`}>
                                            <img src={port.img} className='w-100 rounded-4' loading='lazy' style={{height: '300px'}} alt="gallery" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="tab-pane fade" id="pills-bedrooms" role="tabpanel" aria-labelledby="pills-bedrooms-tab" tabIndex="0">
                            <div className="row gy-4 gx-0 gx-lg-5 gx-md-4 d-flex justify-content-center justify-content-lg-start align-items-center">
                                {galleryImgs.slice(10,21).map((port , i) => (
                                    <div key={i} className="col-lg-4 col-md-6 col-11">
                                        <div className={`gallery-item rounded-4 position-relative wow ${state[i]}`} data-wow-duration="1.5s" data-wow-delay={`${del[i]}`}>
                                            <img src={port.img} className='w-100 rounded-4' loading='lazy' style={{height: '300px'}} alt="gallery" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="tab-pane fade" id="pills-livingrooms" role="tabpanel" aria-labelledby="pills-livingrooms-tab" tabIndex="0">
                            <div className="row gy-4 gx-0 gx-lg-5 gx-md-4 d-flex justify-content-center justify-content-lg-start align-items-center">
                                {galleryImgs.slice(21, ).map((port , i) => (
                                    <div key={i} className="col-lg-4 col-md-6 col-11">
                                        <div className={`gallery-item rounded-4 position-relative wow ${state[i]}`} data-wow-duration="1.5s" data-wow-delay={`${del[i]}`}>
                                            <img src={port.img} className='w-100 rounded-4' loading='lazy' style={{height: '300px'}} alt="gallery" />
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
