import React from 'react'

const Login = () => {
    return (
        <div className="dashboar_page-content account-page">
            {/* Page Content */}
            <section className="log-p">
                <div className="container add-padding">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="log-form chg1">
                                <div className="log-form-heading">
                                    <ul>
                                        <li>
                                            <h2>Login Your Account</h2>
                                            <p>Eiusmod tempor incididunt ut labore et dolore </p>
                                        </li>
                                        <li><img src="images/accounts-icon-1.jpg" alt="img" /></li>
                                        <p />
                                    </ul>
                                </div>
                                <div className="log-form-input">
                                    <input type="text" placeholder="User Name" />
                                    <div className="view-pass">
                                        <input type="password" placeholder="Password" />
                                        <i className="fa-regular fa-eye" />
                                        <i className="fa-regular fa-eye-slash d-none" />
                                    </div>
                                    <div className="btn-contact-log">
                                        <button type="submit" className="btn-1">Login </button>
                                    </div>
                                    <div className="log-form-footer">
                                        <div className="logn-check">
                                            <input type="checkbox" id="remember-me" />
                                            <label htmlFor="remember-me">Remember me</label>
                                        </div>
                                        <div> <a href="#">Forgot Password?</a> </div>
                                    </div>
                                </div>
                            </div>
                            <div className="login-with">
                                <h2>...Or login with:</h2>
                                <ul>
                                    <li>
                                        <i className="fab fa-facebook-f" />
                                        <h3>Facebook</h3>
                                    </li>
                                    <li className="back-colour">
                                        <i className="fab fa-twitter" />
                                        <h3>Twitter</h3>
                                    </li>
                                    <li className="back-colour1">
                                        <i className="fab fa-google-plus-g" />
                                        <h3>Google Plus</h3>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="log-form chg2">
                                <div className="log-form-heading">
                                    <ul>
                                        <li>
                                            <h2>Register Your Account</h2>
                                            <p>Eiusmod tempor incididunt ut labore et dolore </p>
                                        </li>
                                        <li><img src="images/accounts-icon-2.png" alt="img" /></li>
                                        <p />
                                    </ul>
                                </div>
                                <div className="row">
                                    <div className="col-lg-6">
                                        <input type="text" placeholder="First Name" />
                                    </div>
                                    <div className="col-lg-6">
                                        <input type="text" placeholder="Last Name" />
                                    </div>
                                </div>
                                <input type="email" placeholder="Email Address" />
                                <div className="view-pass">
                                    <input type="password" placeholder="Password" />
                                    <i className="fa-regular fa-eye" />
                                    <i className="fa-regular fa-eye-slash d-none" />
                                </div>
                                <div className="view-pass">
                                    <input type="password" placeholder="Retype Password" />
                                    <i className="fa-regular fa-eye" />
                                    <i className="fa-regular fa-eye-slash d-none" />
                                </div>
                                <p>By creating an account, You agree to our <a href="#"> Term &amp; Condition </a> </p>
                                <button type="submit" className="btn-submits">CREATE ACCOUNT </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Page Content */}
        </div>

    )
}

export default Login
