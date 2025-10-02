import Link from 'next/link';
import React from 'react';
import { FaBehance, FaDribbble, FaTwitter, FaGithub } from "react-icons/fa";


const Footer = () => {
    return (
        <section data-bg="dark">
            <footer className="bg-black text-white  position-relative pb-60 pt-120 " >
                <div className="container">
                    {/* Top section: Brand, Newsletter, and Navigation */}
                    <div className="row justify-content-between ">
                        {/* Left Column: Brand and Newsletter */}
                        <div className="col-md-4 col-lg-4">

                            <h2 className="footerlogo">Ashley.</h2>
                            <p className="text-secondary mb-30">Subscribe our newsletter:</p>
                            <form className="footer-form">
                                <input
                                    type="email"
                                    placeholder="ENTER OUR EMAIL"
                                    className=" footer-input"
                                />
                                <button
                                    className="primarybtn mil-subscribe-btn"
                                    type="submit"
                                    aria-label="Subscribe"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="mil-arrow" width="24" height="24" fill="currentColor">
                                        <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z"></path>
                                    </svg>
                                </button>
                            </form>
                        </div>
                        {/* Right Columns: Navigation and Policy */}
                        <div className="col-md-7 col-lg-6">
                            <div className="row justify-content-end">
                                {/* Main Navigation */}
                                <div className="col-md-6 col-lg-7">
                                    <ul className="list-unstyled mb-120">
                                        <li className="mb-30"><Link href="/" className="text-decoration-none footerlink active" >Home</Link></li>
                                        <li className="mb-30"><Link href="/portfolio" className=" text-decoration-none footerlink">Portfolio</Link></li>
                                        <li className="mb-30"><Link href="/services" className=" text-decoration-none footerlink">Services</Link></li>
                                        <li className="mb-30"><Link href="/contact" className=" text-decoration-none footerlink">Contact</Link></li>
                                        <li className="mb-30"><Link href="/blog" className=" text-decoration-none footerlink">Blog</Link></li>
                                    </ul>
                                </div>
                                {/* Policy Links */}
                                <div className="col-md-6 col-lg-5">
                                    <ul className="list-unstyled conditionlist">
                                        <li ><Link href="#" className="text-secondary conditionlink">Privacy Policy</Link></li>
                                        <li ><Link href="#" className="text-secondary conditionlink">Terms and conditions</Link></li>
                                        <li ><Link href="#" className="text-secondary conditionlink">Cookie Policy</Link></li>
                                        <li ><Link href="#" className="text-secondary conditionlink">Careers</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Bottom Section: Copyright and Addresses */}
                    <div className="row justify-content-between flex-sm-row-reverse addressesdetail">

                        {/* Addresses */}
                        <div className="col-md-7 col-lg-6 ">
                            <div className='row justify-content-between'>
                                <div className="col-md-6 col-lg-5 mb-60">
                                    <h6 className="fw-medium  text-white mb-30">Canada</h6>
                                    <p className="text-secondary mb-0">71 South Los Cameros Road, California +51 174 705 812</p>
                                </div>
                                <div className='col-md-6 col-lg-5 mb-60'>
                                    <h6 className="fw-medium  text-white mb-30">Germany</h6>
                                    <p className="text-secondary mb-0">Leehove 40, 2678 MC De Lier, Netherlands +31 174 705 811</p>
                                </div>
                            </div>
                        </div>
                        {/* Copyright */}
                        <div className="col-md-4 col-lg-6 mb-60">

                            <div className="mil-vert-between">
                                <ul className="mb-30 d-flex gap-3 list-unstyled">
                                    <li>
                                        <a href="#." target="_blank" rel="noopener noreferrer" className="social-icon">
                                            <FaBehance size={24} />
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#." target="_blank" rel="noopener noreferrer" className="social-icon">
                                            <FaDribbble size={24} />
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#." target="_blank" rel="noopener noreferrer" className="social-icon">
                                            <FaTwitter size={24} />
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#." target="_blank" rel="noopener noreferrer" className="social-icon">
                                            <FaGithub size={24} />
                                        </a>
                                    </li>
                                </ul>
                                <p className="text-secondary">© Copyright 2023 - Mil. All Rights Reserved.</p>
                            </div>


                        </div>

                    </div>


                </div>
            </footer>
        </section>

    );
};

export default Footer;