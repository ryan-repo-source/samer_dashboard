import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Skeleton from 'react-loading-skeleton';
import { useAuthContext } from '../context/authContext';
import { toast, ToastContainer } from 'react-toastify';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../components/CheckoutForm';
import secureLocalStorage from 'react-secure-storage';

const stripePromise = loadStripe('pk_test_51RgPW4FQdeg0WFwClduaLiDoSgp8bov4hBVvrR32WxRmVweynQJaf6kwFCFwUdq1NXoQP884rnajTZTsTbAZhaJs00SIF3DWcl');

const Packages = () => {
    const [packages, setPackages] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [subscribing, setSubscribing] = useState(false);
    const [clientSecret, setClientSecret] = useState(null);
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [subscriptionId, setSubscriptionId] = useState(null);

    const { getAuth, renderHTML, isSubscriptionRunning } = useAuthContext();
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

    const handleSubscribe = async (id) => {
        setSubscribing(true);
        try {
            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}create-intent`,
                {
                    user_id: user.id,
                    package_id: id,
                }
            );
            if (response.status === 200 && response.data.client_secret) {
                setClientSecret(response.data.client_secret);
                setSubscriptionId(response.data.subscription_id);
                const pkg = packages.find(p => p.id === id);
                setSelectedPackage(pkg);
            } else {
                toast.error('Failed to create payment intent');
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Error occurred');
        } finally {
            setSubscribing(false);
        }
    };

    const handleCancel = async () => {
        if (!user?.id) return;
        const confirmCancel = window.confirm("Are you sure you want to cancel your subscription? This action cannot be undone.");
        if (!confirmCancel) return;
        setSubscribing(true);
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}cancel-subscription`, {
                user_id: user.id,
            });
            if (res.data.code === 200) {
                toast.success(res.data.message);
                window.location.reload();
                const userData = JSON.parse(secureLocalStorage.getItem("user"));
                if (userData) {
                    userData.sub_status = 0;
                    secureLocalStorage.setItem("user", JSON.stringify(userData));
                    getAuth(userData);
                }
            } else {
                toast.error('Failed to cancel subscription');
            }
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || 'Cancel error');
        } finally {
            setSubscribing(false);
        }
    };

    return (
        <section className="package-sec price-page">
            <div className="container">
                <h2>My Subscriptions</h2>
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
                                        {user?.sub_expires ? (
                                            new Date(user.sub_expires) > new Date() ? (
                                                <span className="subscription_valid_wrp">
                                                    Subscription valid until{" "}
                                                    ({new Date(user.sub_expires).toLocaleString("en-US", {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })})
                                                </span>
                                            ) : (
                                                <span className="subscription_expired_wrp">
                                                    Subscription expired
                                                </span>
                                            )
                                        ) : null}
                                        {renderHTML(pkg.detail)}
                                        <div className="pkg-btn">
                                            {isSubscriptionRunning() ? (
                                                <button
                                                    className="btn-1 cancel-btn"
                                                    onClick={() => handleCancel(pkg.id)}
                                                    disabled={subscribing}
                                                >
                                                    {subscribing ? 'Cancelling...' : 'Cancel Subscription'}
                                                </button>
                                            ) : (
                                                <button
                                                    className={`btn-1 ${user?.sub_expires ? 'renew_btn' : ''}`}
                                                    onClick={() => handleSubscribe(pkg.id)}
                                                    disabled={subscribing}
                                                >
                                                    {subscribing
                                                        ? 'Processing...'
                                                        : user?.sub_expires
                                                            ? 'Renew Subscription'
                                                            : 'Get Started'}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
            <ToastContainer position="top-right" autoClose={3000} />
            {clientSecret && (
                <div className="stripe-modal">
                    <div className="stripe-modal-content">
                        <button className="stripe-modal-close" onClick={() => {
                            setClientSecret(null);
                            setSelectedPackage(null);
                            setSubscriptionId(null)
                        }}>
                            &times;
                        </button>
                        <Elements stripe={stripePromise} options={{ clientSecret, subscriptionId }}>
                            <CheckoutForm
                                clientSecret={clientSecret}
                                subscriptionId={subscriptionId}
                                selectedPackage={selectedPackage}
                                onComplete={() => {
                                    setClientSecret(null);
                                    setSelectedPackage(null);
                                    setSubscriptionId(null);
                                    fetchPackages();
                                }}
                            />
                        </Elements>
                    </div>
                </div>
            )}
        </section>

    );
};

export default Packages;
