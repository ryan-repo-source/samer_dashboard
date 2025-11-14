import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import { useAuthContext } from '../context/authContext';
import { toast, ToastContainer } from 'react-toastify';

const Subscription = () => {
    const [packages, setPackages] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [subscribing, setSubscribing] = useState(false);
    const { renderHTML, getAuth } = useAuthContext();
    const user = getAuth();

    const fetchPackages = async () => {
        try {
            const response = await axios.get(`${process.env.REACT_APP_API_URL}get-packages`);
            setPackages(response.data?.data || []);
        } catch (err) {
            console.error('Error fetching packages:', err);
            setError('Failed to load packages.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPackages();
    }, []);

    const handleSubscribe = async (packageId) => {
        if (!user?.id) {
            toast.error('User not logged in');
            return;
        }
        const paymentIntentId = prompt('Enter Stripe PaymentIntent ID (demo only)');
        if (!paymentIntentId) {
            toast.warning('PaymentIntent ID is required!');
            return;
        }
        try {
            setSubscribing(true);
            const res = await axios.post(`${process.env.REACT_APP_API_URL}create-subscription`, {
                user_id: user.id,
                package_id: packageId,
                stripe_payment_id: paymentIntentId,
            });

            if (res.data?.success) {
                toast.success('Subscription created successfully!');
            } else {
                toast.error('Failed to create subscription.');
            }
        } catch (err) {
            console.error('Subscription error:', err);
            toast.error('Something went wrong.');
        } finally {
            setSubscribing(false);
        }
    };

    return (
        <section className="package-sec price-page">
            <div className="container">
                <div className="row">
                    {loading ? (
                        [1].map((skeleton) => (
                            <div className="col-xl-4" key={skeleton}>
                                <div className="packages-box">
                                    <div className="packages-head">
                                        <Skeleton height={40} count={2} />
                                    </div>
                                    <div className="packages-body">
                                        <Skeleton height={30} count={7} />
                                        <div className="pkg-btn">
                                            <Skeleton height={50} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : error ? (
                        <div className="col-12 text-center text-danger">
                            <p>{error}</p>
                        </div>
                    ) : (
                        packages.map((pkg) => (
                            <div className="col-xl-4" key={pkg.id}>
                                <div className="packages-box">
                                    <div className="packages-head">
                                        <h5>{pkg.name}</h5>
                                        <h3>${pkg.price} <sub>/ MO</sub></h3>
                                    </div>
                                    <div className="packages-body">
                                        {renderHTML(pkg.detail)}
                                        <div className="pkg-btn">
                                            <button
                                                className="btn-1"
                                                onClick={() => handleSubscribe(pkg.id)}
                                                disabled={subscribing}>
                                                {subscribing ? 'Processing...' : 'Get Started'}{' '}
                                                <i className="fa-solid fa-paper-plane-top" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
            <ToastContainer position="top-right" autoClose={3000} />
        </section>
    );
};

export default Subscription;
