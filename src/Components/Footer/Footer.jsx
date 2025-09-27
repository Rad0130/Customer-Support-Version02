import React from 'react';
import xlogo from '../../assets/xlogo.svg'
import linkedin from '../../assets/linkedin.svg'
import fb from '../../assets/fb.svg'
import mail from '../../assets/mail.svg'

const Footer = () => {
    return (
        <div>
            <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
                <div className='w-[220px] ml-0 md:ml-30'>
                    <h3 className='font-bold text-xl'>CS — Ticket System</h3>
                    <p>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                    </p>
                </div>
                <nav>
                    <h6 className="font-medium text-[16px] text-white">Company</h6>
                    <a className="link link-hover">About us</a>
                    <a className="link link-hover">Contact</a>
                    <a className="link link-hover">Jobs</a>
                    <a className="link link-hover">Press kit</a>
                </nav>
                <nav>
                    <h6 className="font-medium text-[16px] text-white">Services</h6>
                    <a className="link link-hover">Branding</a>
                    <a className="link link-hover">Design</a>
                    <a className="link link-hover">Marketing</a>
                    <a className="link link-hover">Advertisement</a>
                </nav>
                <nav>
                    <h6 className="font-medium text-[16px] text-white">Information</h6>
                    <a className="link link-hover">Terms of use</a>
                    <a className="link link-hover">Privacy policy</a>
                    <a className="link link-hover">Cookie policy</a>
                </nav>
                <nav>
                    <h6 className="font-medium text-[16px] text-white">Social Links</h6>
                    <div className='flex items-center gap-2'>
                        <img className='w-3.5 h-3.5 bg-white rounded-4xl p-0.5' src={xlogo} alt="" />
                        <a className="link link-hover">@CS — Ticket System</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <img className='w-3.5 h-3.5 bg-white rounded-4xl p-0.5' src={linkedin} alt="" />
                        <a className="link link-hover">@CS — Ticket System</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <img className='w-3.5 h-3.5 bg-white rounded-4xl p-0.5' src={fb} alt="" />
                        <a className="link link-hover">@CS — Ticket System</a>
                    </div>
                    <div className='flex items-center gap-2'>
                        <img className='w-3.5 h-3.5 bg-white rounded-4xl p-0.5' src={mail} alt="" />
                        <a className="link link-hover">@CS — Ticket System</a>
                    </div>
            
                </nav>
            </footer>
            <div className='h-15 bg-[oklch(14%_0.005_285.823)]'>
                <div className='w-full md:w-[1520px] h-full border-t border-y-gray-700 mx-auto flex justify-center items-center'>
                    <h2 
                        className='flex justify-center items-center border-white-200 text-center text-white'>© 2025 CS — Ticket System. All rights reserved.
                    </h2>
                </div>
            </div>
        </div>
    );
};

export default Footer;