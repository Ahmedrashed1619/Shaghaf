import React, { useEffect , useContext } from 'react';
import { langContext } from '../../componants/Context/store';
import WOW from 'wowjs';
import $ from 'jquery';
import EmailForm from '../../componants/EmailForm';
import HeaderSection from '../../componants/Header-Section';
import cobtactImage from '../../images/Gallery/top4.jpg';

export default function Contact() {

  let { isEng } = useContext(langContext);

  useEffect(() => {
    $('.contact').addClass('active');
    return () => {
      $('.contact').removeClass('active');
    }
  }, [])

  useEffect(() => {
    $('html , body').animate({ scrollTop: 0 }, 200);
  }, []);

  useEffect(() => {
    new WOW.WOW().init();
  }, []);

  // return ( <></> )

  return (
    <>
      {/* top */}
      <HeaderSection image={cobtactImage} />

      {/* contact */}
      <section className="pb-5 pt-3" dir={isEng ? 'ltr' : 'rtl'}>
          <div className="container">
              <div className=" row gx-md-5 gx-0 gy-5 d-flex justify-content-center align-items-center mt-3">
                  <div className="col-md-6 col-11">
                    <div className="wow fadeInRight" data-wow-duration="1.5s">
                        <iframe title='google map' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3605.4229117255463!2d55.628606!3d25.357139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ef5f3001c3059b1%3A0x4d18dc96889083f4!2z2LTYutmBINin2YTYp9io2K_Yp9i5INmE2YTZhtis2KfYsdip!5e0!3m2!1sen!2seg!4v1725599432900!5m2!1sen!2seg" width="100%" height="450" style={{border: '0'}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                  </div>
                  <div className="col-md-6 col-11">
                    <EmailForm />
                  </div>
              </div>
          </div>
      </section>

    </>
  )
}
