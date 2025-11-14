import React from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useAuthContext } from '../context/authContext';
import { useNavigate } from 'react-router-dom';
import secureLocalStorage from 'react-secure-storage';

const CheckoutForm = ({ clientSecret, selectedPackage, onComplete, subscriptionId }) => {
    const stripe = useStripe();
    const elements = useElements();
    const { getAuth, getOrders } = useAuthContext();
    const user = getAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        const result = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements.getElement(CardElement),
            },
        });
        if (result.error) {
            toast.error(result.error.message);
        } else {
            if (result.paymentIntent.status === 'succeeded') {
                try {
                    const res = await axios.post(`${process.env.REACT_APP_API_URL}confirm-payment`, {
                        user_id: user.id,
                        package_id: selectedPackage.id,
                        intent_id: result.paymentIntent.id,
                        subscription_id: subscriptionId,
                    });
                    if (res.data.code === 200 && res.data.status === true) {
                        toast.success(res.data.message);
                        const userData = JSON.parse(secureLocalStorage.getItem("user"));
                        if (userData) {
                            userData.sub_status = 1;
                            const currentDate = new Date();
                            const expiresDate = new Date(currentDate.setMonth(currentDate.getMonth() + 1));
                            userData.sub_expires = expiresDate.toISOString();
                            secureLocalStorage.setItem("user", JSON.stringify(userData));
                            getAuth(userData);
                        }
                        getOrders();
                        setTimeout(() => {
                            navigate('/dashboard/thankyou');
                            window.location.reload();
                        }, 1000)
                    } else {
                        toast.error(res.data.message);
                    }
                    onComplete();
                } catch (error) {
                    toast.error("Payment saved but failed to notify backend." || error.response.data.message);
                    console.error(error);
                }
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className='checkout_form_wrp'>
            <h4>Checkout: {selectedPackage?.name}</h4>
            <p>Amount: <strong>${selectedPackage?.price}</strong></p>
            <div className="form-group mb-3">
                <CardElement options={{ style: { base: { fontSize: '16px' } } }} />
            </div>
            <button className="btn btn-primary w-100" type="submit" disabled={!stripe}>
                Pay ${selectedPackage?.price}
            </button>
        </form>
    );
};

export default CheckoutForm;
