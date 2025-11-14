import React from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import axios from 'axios';
import { useAuthContext } from '../context/authContext';
import { toast } from 'react-toastify';
import secureLocalStorage from 'react-secure-storage';
import { useNavigate } from 'react-router-dom';

const BookingCheckoutForm = ({ clientSecret, bookingDate, bookingSlot, onComplete, bookPrice }) => {
    const stripe = useStripe();
    const elements = useElements();
    const { getAuth, setBookingDone } = useAuthContext();
    const user = getAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        const result = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements.getElement(CardElement),
                billing_details: {
                    name: user.name,
                    email: user.email,
                },
            },
        });

        if (result.error) {
            toast.error(result.error.message || 'Payment failed');
        } else if (result.paymentIntent.status === 'succeeded') {
            try {
                const res = await axios.post(`${process.env.REACT_APP_API_URL}complete-booking`, {
                    user_id: user.id,
                    date: bookingDate,
                    slot: bookingSlot,
                    payment_intent_id: result.paymentIntent.id,
                });
                if (res.status === 200 && res.data.status === true) {
                    const bookingData = res.data;
                    secureLocalStorage.setItem('bookingConfirm', JSON.stringify(bookingData));
                    secureLocalStorage.setItem('bookingDone', true);
                    setBookingDone(true);
                    toast.success('Booking confirmed!');
                    onComplete();
                    setTimeout(() => {
                        navigate('/dashboard/');
                        window.location.reload();
                    }, 3000)
                }
                else {
                    toast.error('Payment succeeded, but booking confirmation failed.');
                }
            } catch (err) {
                toast.error('Error confirming booking');
                console.error(err);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className='checkout_form_wrp'>
            <h4>Booking Checkout</h4>
            <p>Amount: <strong>${bookPrice}</strong></p>
            <div className="form-group mb-3">
                <CardElement />
            </div>
            <button className="btn btn-primary w-100" type="submit" disabled={!stripe}>Pay Now ${bookPrice}</button>
        </form>
    );
};

export default BookingCheckoutForm;
