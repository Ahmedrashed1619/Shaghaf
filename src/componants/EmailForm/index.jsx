import React, { useState, useEffect , useContext } from 'react';
import { langContext } from '../../componants/Context/store';
import WOW from 'wowjs';
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';

export default function EmailForm() {

    let { isEng } = useContext(langContext);

    useEffect(() => {
        new WOW.WOW().init();
    }, []);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const templateParams = {
            from_name: name,
            from_email: email,
            from_phone: phone,
            to_name: 'Ahmed Rashed',
            // to_name: 'Fadi Malas',
            message: message
        };
        const serviceId = 'service_5kj2f8m';
        const templateId = 'template_pso98ed';
        // const templateId = 'template_b72enjg';
        const publicKey = 'KrqnbuW9dXkylO-sJ';
        // const publicKey = 'S9EA1KOgJLk_NS73V';

        // using axios instead of emailjs
        // const data = {
        //     service_id: serviceId,
        //     template_id: templateId,
        //     user_id: publicKey,
        //     template_params: templateParams,
        // }

        // try {
        //     const res = await axios.post('https://api.emailjs.com/api/v1.0/email/send', data);
        //     if (res.status === 200) {
        //         alert('Your email has been sent successfully');
        //         setTimeout(() => {
        //             setName('');
        //             setEmail('');
        //             setPhone('');
        //             setMessage('');
        //         }, 1000);
        //     }
        // } catch (error) {
        //     console.error(error);
        // }

        emailjs.send(serviceId, templateId, templateParams, publicKey)
            .then(
                (response) => {
                    if(response.status === 200) {
                        if(response.status === 200) {
                            Swal.fire({
                                position: "top",
                                icon: "success",
                                title: "Your email has been sent successfully",
                                showConfirmButton: false,
                                timer: 2000
                            });
                            setTimeout(() => {
                                setName('');
                                setEmail('');
                                setPhone('');
                                setMessage('');
                            }, 2000);
                        }
                        else {
                            Swal.fire({
                                position: "top",
                                icon: 'error',
                                title: 'An error occurred while sending. You can try again!',
                                showConfirmButton: false,
                                timer: 5000
                            })
                        }
                    }
                },
                (error) => {
                    Swal.fire({
                        position: "top",
                        icon: 'error',
                        title: 'An error occurred while sending. You can try again!',
                        showConfirmButton: false,
                        timer: 5000
                    })
                },
            );
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className='mb-3 wow fadeInLeft' data-wow-duration="1.5s">
                <label className='h6' htmlFor="name">{isEng ? 'Name' : 'الإسـم'}</label>
                <input id="name" type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} required className="form-control mt-0 mx-auto bg-light" placeholder="Enter your name.." />
            </div>

            <div className='mb-3 wow fadeInRight' data-wow-duration="1.5s">
                <label className='h6' htmlFor="email">{isEng ? 'Email' : 'الإيميـل'}</label>
                <input id="email" type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="form-control mt-0 mx-auto bg-light" placeholder="email@gmail.com" />
            </div>

            <div className='mb-3 wow fadeInLeft' data-wow-duration="1.5s">
                <label className='h6' htmlFor="phone">{isEng ? 'Mobile' : 'الموبايـل'}</label>
                <input id="phone" type="tel" name="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required className="form-control mt-0 mx-auto bg-light" placeholder="Enter your phone number" />
            </div>

            <div className='mb-4 wow fadeInLeft' data-wow-duration="1.5s">
                <label className='h6' htmlFor="message">{isEng ? 'Message' : 'الرسالــة'}</label>
                <textarea id='message' cols={10} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="form-control mx-auto bg-light" placeholder="Enter your message here" />
            </div>

            <div className="d-flex justify-content-center align-items-center wow fadeInUp" data-wow-duration="1.5s">
                <button type='submit' className='btn main-btn py-2 px-4 h6' style={{fontWeight: '600'}}>{isEng ? 'Send Message' : 'إرسـال الرسالــة'}</button>
            </div>
        </form>
    )
}