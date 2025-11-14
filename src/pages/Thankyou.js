import React from 'react';
import { Link } from 'react-router-dom';

const Thankyou = () => {
    return (
        <section className="thankyou_secc py-5 text-center">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-8 col-lg-6">
                        <div className="thankyou_wrpr p-4 border rounded-4 shadow-sm bg-white">
                            <div className="icon-circle mb-4">
                                <i className="fa-solid fa-check-double text-success" style={{ fontSize: '50px' }}></i>
                            </div>
                            <h2 className="mb-3">Payment Successful!</h2>
                            <p className="text-muted mb-4">Thank you for your purchase. We've received your payment and your package has been activated.</p>
                            <Link to="/dashboard" className="btn btn-primary px-4">
                                Go to Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Thankyou;
