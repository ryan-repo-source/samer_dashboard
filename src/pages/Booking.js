import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthContext } from '../context/authContext';
import { toast, ToastContainer } from 'react-toastify';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import BookingCheckoutForm from '../components/BookingCheckoutForm';
import Skeleton from 'react-loading-skeleton';

const stripePromise = loadStripe('pk_test_51RgPW4FQdeg0WFwClduaLiDoSgp8bov4hBVvrR32WxRmVweynQJaf6kwFCFwUdq1NXoQP884rnajTZTsTbAZhaJs00SIF3DWcl');

const Booking = () => {
    const { getAuth, bookingDone } = useAuthContext();
    const user = getAuth();

    useEffect(() => {
        if (bookingDone === false) {
            toast.info('Please complete your booking to unlock all features.');
        }
    }, [bookingDone]);

    const [submitted, setSubmitted] = useState(false);
    const [date, setDate] = useState('');
    const [availableSlots, setAvailableSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState('');
    const [clientSecret, setClientSecret] = useState(null);
    const [bookPrice, setBookPrice] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchAvailableSlots = async (selectedDate) => {
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}get-available-slots`, {
                date: selectedDate
            });
            setAvailableSlots(res.data.slots || []);
            setLoading(false);
        } catch (err) {
            console.error('Failed to fetch slots', err);
        }
    };

    const handleDateChange = (e) => {
        const selectedDate = e.target.value;
        setDate(selectedDate);
        setSelectedSlot('');
        setAvailableSlots([]);
        if (selectedDate) {
            fetchAvailableSlots(selectedDate);
        }
    };

    const handleSlotChange = (slot) => {
        setSelectedSlot(slot);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!date || !selectedSlot) {
            toast.error('Please select a date and a time slot');
            return;
        }
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}booking-intent`, {
                user_id: user.id,
                booking_date: date,
                booking_slot: selectedSlot
            });
            if (res.status === 200 && res.data.client_secret) {
                setClientSecret(res.data.client_secret);
                setBookPrice(res.data.amount)
            } else {
                toast.error('Failed to initiate booking');
            }
        } catch (err) {
            console.error('Booking intent error:', err);
            toast.error(err.response?.data?.message || 'Booking failed');
        }
    };

    const formatToAmPm = (time24) => {
        const [hour, minute] = time24.split(':').map(Number);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        return `${hour12}:${minute.toString().padStart(2, '0')} ${ampm}`;
    };

    const filteredSlots = availableSlots.filter(slot => {
        if (!date) return true;

        const today = new Date();
        const selected = new Date(date);
        if (selected.toDateString() === today.toDateString()) {
            const [slotHour, slotMinute] = slot.split(':').map(Number);
            return (
                slotHour > today.getHours() ||
                (slotHour === today.getHours() && slotMinute > today.getMinutes())
            );
        }
        return true;
    });

    return (
        <div className="dashboar_page-content booking-page">
            <div className="booking-head">
                <h3>Booking</h3>
            </div>
            <div className="row">
                <div className="col-xl-4 col-lg-5 noRigth">
                    <div className="booking-image">
                        <img src="/dashboard/images/bk-1.jpg" className="bk-1" alt="" />
                    </div>
                </div>

                <div className="col-xl-8 col-lg-7 noLeft">
                    <div className={`booking-content ${submitted ? 'success-mode' : ''}`}>
                        {!submitted ? (
                            <>
                                <h4>Booking Appointment</h4>
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label>Select new date of your appointment</label>
                                        <input
                                            type="date"
                                            className="form-control"
                                            onChange={handleDateChange}
                                            value={date}
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                    </div>
                                    {date && (
                                        <div className="row">
                                            <div className="col-12">
                                                <div className="book-check">
                                                    <div className="days-btn-container">
                                                        {loading ? (
                                                            Array.from({ length: 10 }).map((_, index) => (
                                                                <div key={index} style={{ display: 'inline-block' }}>
                                                                    <Skeleton height={35} width={60} />
                                                                </div>
                                                            ))
                                                        ) : filteredSlots.length > 0 ? (
                                                            filteredSlots.map((slot, index) => (
                                                                <React.Fragment key={index}>
                                                                    <input
                                                                        className="day-btn"
                                                                        id={`time${index}`}
                                                                        type="radio"
                                                                        name="slot"
                                                                        value={slot}
                                                                        checked={selectedSlot === slot}
                                                                        onChange={() => handleSlotChange(slot)}
                                                                    />
                                                                    <label className="day-label" htmlFor={`time${index}`}>
                                                                        {formatToAmPm(slot)}
                                                                    </label>
                                                                </React.Fragment>
                                                            ))
                                                        ) : (
                                                            <p>No slots available for this date.</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-xl-6 col-lg-6">
                                                <div className="customer-profile">
                                                    <ul>
                                                        <li>
                                                            {
                                                                !user?.photo || user.photo === "https://samerchoucairconsulting.net/backend/"
                                                                    ? <span className='profile_img'>{user?.fname?.[0]}{user?.lname?.[0]}</span>
                                                                    : <img src={user.photo} className="csp-1" alt="" />
                                                            }
                                                        </li>
                                                        <li>
                                                            <h5>{user.fname} {user.lname}</h5>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="bok-btn">
                                                    <button type="submit" className="bk-btn2">Submit Now</button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </form>
                            </>
                        ) : (
                            <div className="success-screen">
                                <div className="success-checkmark">
                                    <div className="check-icon">
                                        <span className="checkmark">✓</span>
                                    </div>
                                </div>
                                <h2 className="success-title">Appointment Confirmed</h2>
                                <p className="success-message">Your booking has been successfully scheduled. A confirmation has been sent to your email.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <ToastContainer position="top-right" autoClose={3000} />
            {clientSecret && (
                <div className="stripe-modal">
                    <div className="stripe-modal-content">
                        <button
                            className="stripe-modal-close"
                            onClick={() => {
                                setClientSecret(null);
                                setBookPrice(null);
                            }}
                        >
                            &times;
                        </button>
                        <Elements stripe={stripePromise} options={{ clientSecret, bookPrice }}>
                            <BookingCheckoutForm
                                clientSecret={clientSecret}
                                bookPrice={bookPrice}
                                bookingDate={date}
                                bookingSlot={selectedSlot}
                                onComplete={() => {
                                    setSubmitted(true);
                                    setClientSecret(null);
                                    setBookPrice(null);
                                }}
                            />
                        </Elements>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Booking;
