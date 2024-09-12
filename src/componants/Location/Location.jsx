import React
// { useContext , useEffect } 
from 'react';
// import { langContext } from '../../componants/Context/store';
// import author from '../../images/Home/Ellipse 7.png';
// import author1 from '../../images/Home//testimonial-1.jpg';
// import author2 from '../../images/Home//testimonial-2.jpg';
// import OwlCarousel from 'react-owl-carousel';
// import 'owl.carousel/dist/assets/owl.carousel.css';
// import 'owl.carousel/dist/assets/owl.theme.default.css';
// import WOW from 'wowjs';
// import $ from 'jquery';

export default function Location() {

    // let { isEng } = useContext(langContext);

    // useEffect(() => {
    //     new WOW.WOW().init();
    // }, []);

    // const options = {
    //     items: 1,
    //     responsiveClass: true,
    //     autoplayHoverPause: true,
    //     margin: 20,
    //     smartSpeed: 1000,
    //     nav: false,
    //     dots: true,
    //     loop: true,
    //     autoplay: true,
    //     mouseDrag: true,
    //     touchDrag: false,
    // }

    // const items = [
    //     {
    //         id: 1,
    //         name: 'Hany Abd Elfatah',
    //         comment: 'تصميمات مودرن جدا أسعار ممتازه النقل والتركيب كان مجاني وخدمة ما بعد البيع ممتازه جدا السيلز كلهم بروفيشنال في التعامل حقيقي مبسوط اني اتعاملت مع سمارت شكرا ليكم وأكيد هكرر التجربه تاني ♥️',
    //         img: author
    //     },
    //     {
    //         id: 2,
    //         name: 'Beshoy Nady',
    //         comment: 'قيمة ممتازه مقابل سعر قليل مواعيد التسليم مظبوطه الناس كلهم هناك ذوق جدا',
    //         img: author1
    //     },
    //     {
    //         id: 3,
    //         name: 'Mariam Farag',
    //         comment: 'تجربة رائعة والمنتجات جودتها كويسة جدا والتعامل في منهي الإحترام والتصاميم مودرن ومميزه.. أكيد هكرر التجربة ',
    //         img: author2
    //     },
    //     {
    //         id: 4,
    //         name: 'Shaymaa Fouad',
    //         comment: 'الفرش أكتر من رائع وناس محترمة جدا وذوق في التعامل والتسليم في الميعاد.. أشكركم جدا',
    //         img: author2
    //     },
    //     {
    //         id: 5,
    //         name: 'Ahmed Hossam',
    //         comment: 'عن تجربة أول تعامل معكم ولن يكون أخر تعامل',
    //         img: author
    //     },
    //     {
    //         id: 6,
    //         name: 'Peter Romis',
    //         comment: 'اشتريت فرش بيتي كله وكانوا في قمة الرقي والتعامل .. شكرا لكم',
    //         img: author1
    //     },
    // ]

  return (
    <div className="col-12">
        <div className="img-location row d-flex justify-content-center align-items-center">
            <div className="col-lg-6 col-md-8 col-sm-10 col-11">
                {/* <OwlCarousel {...options} className='wow fadeIn' data-wow-duration="1.5s" data-wow-delay="0.5s">
                    {items.map(({id, name, comment, img}) => (
                        <div key={id} className="slide rounded-4 p-5 bg-white d-flex justify-content-center flex-column">
                            <p className='mb-4 text-center' style={{fontWeight: '600'}}>{comment}</p>
                            <div className="author d-flex align-items-center">
                                <img src={img} alt="author" loading='lazy' className={isEng ? 'me-3' : 'ms-3'} />
                                <h6 className='mb-0 text-black fw-bold' style={{fontWeight: '600'}}>{name}</h6>
                            </div>
                        </div>
                    ))}
                </OwlCarousel> */}
            </div>
        </div>
    </div>
  )
}
