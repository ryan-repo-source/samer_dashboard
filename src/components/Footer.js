import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer>
            <div className="footer-sec">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 col-md-5 col-12">
                            <div className="footer-logo wow fadeInUp" data-wow-duration="2s">
                                <Link to="/"> <img src="images/logo-footer.gif" alt="img" /> </Link>
                                <p>The company's journey began with the vision of Samer Chocair, an experienced investment strategist and business development executive with 20 years of experience in private wealth management</p>
                                <ul>
                                    {/* <li><Link to="#"><i className="fab fa-instagram" /></Link></li> */}
                                    <li><a href="https://x.com/SamerChoucair19"><i className="fa-brands fa-x-twitter" /></a></li>
                                    <li><a href="https://www.youtube.com/@SamerChoucairConsulting" target='_blank'><i className="fab fa-youtube" /></a></li>
                                    <li><a href="https://www.linkedin.com/in/samer-choucair-3baa727?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target='_blank'><i className="fab fa-linkedin-in" /></a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-12">
                            <div className="footer-link-row">
                                <div className="row">
                                    <div className="col">
                                        <div className="quick-link wow fadeInUp" data-wow-duration="2s">
                                            <h2>Quick Links</h2>
                                            <ul>
                                                <li><Link to="/">Home</Link></li>
                                                <li><Link to="/about-us">About Us</Link></li>
                                                <li><Link to="/services">Services</Link></li>
                                                <li><Link to="/contact-us">Contact Us</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="quick-link wow fadeInDown" data-wow-duration="2s">
                                            <h2>Information</h2>
                                            <ul>
                                                <li><Link to="#">Licensing</Link></li>
                                                <li><Link to="#">Support</Link></li>
                                                <li><Link to="#">Privacy Policy</Link></li>
                                                <li><Link to="#">Terms of Service</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="contact-us-link wow fadeInUp" data-wow-duration="2s">
                                            <h2>Contact Us</h2>
                                            <ul>
                                                <li><Link to="Tel:346268 0841">+(346) 268 0841</Link></li>
                                                <li><Link to="#">Pearland, TX 77584</Link></li>
                                                <li><Link className="under-line" to="mailto:samer@samerchoucairconsulting.com">samer@samerchoucairconsulting.com</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom-row">
                    <div className="row">
                        <div className="col-lg-12 col-md-12 col-12 wow bounceIn" data-wow-duration="2s">
                            <p>© 2024 Samer Choucair Consulting. All rights reserved.</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>

    )
}

export default Footer