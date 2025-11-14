import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { toast, ToastContainer } from 'react-toastify';
import Skeleton from 'react-loading-skeleton';
import { useAuthContext } from '../context/authContext';

const PackagesInner = () => {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [subscribing, setSubscribing] = useState(false);

    const { getAuth, renderHTML } = useAuthContext();
    const user = getAuth();

    const stripe = useStripe();
    const elements = useElements();

    useEffect(() => {
        axios.get(`${process.env.REACT_APP_API_URL}get-packages`)
            .then((res) => setPackages(res.data?.data || []))
            .catch(() => toast.error("Failed to load packages"))
            .finally(() => setLoading(false));
    }, []);

    const handleSubscribe = async (pkgId) => {
        setSubscribing(true);
        try {
            const card = elements.getElement(CardElement);
            const { error, paymentMethod } = await stripe.createPaymentMethod({
                type: 'card',
                card,
            });

            if (error) {
                toast.error(error.message);
                setSubscribing(false);
                return;
            }

            const response = await axios.post(`${process.env.REACT_APP_API_URL}create-intent`, {
                user_id: user.id,
                package_id: pkgId,
                payment_method: paymentMethod.id,
            });

            if (response.status === 200) {
                toast.success("Subscription successful");
            } else {
                toast.error("Subscription failed");
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong");
        } finally {
            setSubscribing(false);
        }
    };

    return (
        <section className="package-sec price-page">
            <div className="container">
                <div className="row">
                    {loading ? (
                        <div className="col-12"><Skeleton height={200} /></div>
                    ) : (
                        packages.map((pkg) => (
                            <div className="col-xl-4" key={pkg.id}>
                                <div className="packages-box">
                                    <div className="packages-head">
                                        <h5>{pkg.name}</h5>
                                        <h3>${pkg.price} <sub>/MO</sub></h3>
                                    </div>
                                    <div className="packages-body">
                                        {renderHTML(pkg.detail)}
                                        <form onSubmit={(e) => {
                                            e.preventDefault();
                                            handleSubscribe(pkg.id);
                                        }}>
                                            <CardElement />
                                            <button className="btn-1" type="submit" disabled={subscribing}>
                                                {subscribing ? 'Processing...' : 'Get Started'}
                                            </button>
                                        </form>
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

export default PackagesInner;
