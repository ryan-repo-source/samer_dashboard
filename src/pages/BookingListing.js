import React, { useEffect, useState } from 'react';
import { useAuthContext } from '../context/authContext';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const BookingListing = () => {
    const { loading, bookList } = useAuthContext();
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const getCountdown = (bookingDate, bookingSlot) => {
        const targetTime = new Date(`${bookingDate}T${bookingSlot}`);
        const diffMs = targetTime - now;
        if (diffMs <= 0) return null;
        const diffSec = Math.floor(diffMs / 1000);
        const days = Math.floor(diffSec / (3600 * 24));
        const hours = Math.floor((diffSec % (3600 * 24)) / 3600);
        const minutes = Math.floor((diffSec % 3600) / 60);
        const seconds = diffSec % 60;

        let parts = [];
        if (days > 0) parts.push(`${days} day${days > 1 ? 's' : ''}`);
        if (hours > 0) parts.push(`${hours} hr${hours > 1 ? 's' : ''}`);
        if (minutes > 0) parts.push(`${minutes} min${minutes > 1 ? 's' : ''}`);
        parts.push(`${seconds} sec${seconds > 1 ? 's' : ''}`);

        return parts.join(' ');
    };

    const upcomingBookings = bookList?.filter(b =>
        new Date(`${b.booking_date}T${b.booking_slot}`) > now
    ) || [];

    const archiveBookings = bookList?.filter(b =>
        new Date(`${b.booking_date}T${b.booking_slot}`) <= now
    ) || [];

    const renderTable = (data, isArchive = false) => (
        <table className="table modern-table">
            <thead>
                <tr>
                    <th>Booking Date</th>
                    <th>Booking Slot</th>
                    <th>Start Zoom Meeting</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>View</th>
                </tr>
            </thead>
            <tbody>
                {data.map(bokng => {
                    const countdown = getCountdown(bokng.booking_date, bokng.booking_slot);
                    return (
                        <tr key={bokng.id}>
                            <td>{new Date(bokng.booking_date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}</td>
                            <td>{new Date(`1970-01-01T${bokng.booking_slot}`).toLocaleTimeString('en-US', {
                                hour: 'numeric',
                                minute: '2-digit'
                            })}</td>
                            <td>
                                {isArchive ? (
                                    <button className="zoom_btn" disabled>
                                        Meeting Ended <i className="fa-solid fa-video"></i>
                                    </button>
                                ) : (
                                    countdown === null ? (
                                        <Link to={bokng.join_url} className='zoom_btn'>
                                            Join Now <i className="fa-solid fa-video"></i>
                                        </Link>
                                    ) : (
                                        <span className="zoom_countdown">{countdown}</span>
                                    )
                                )}
                            </td>
                            <td>
                                <span className={isArchive ? "text-muted" : ""}>
                                    ${bokng.amount}
                                </span>
                            </td>
                            <td>
                                <span className={`status-badge ${isArchive ? "archived" : bokng.status.toLowerCase()}`}>
                                    {bokng.status.charAt(0).toUpperCase() + bokng.status.slice(1)}
                                </span>
                            </td>
                            <td>
                                <Link to={`/dashboard/booking-detail/${bokng.id}`}>
                                    <i className="fa-solid fa-eye"></i>
                                </Link>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );

    return (
        <div className="dashboar_page-content orderlisting_page booking_listing_pgg">
            <div className='row'>
                <div className='col-lg-12'>
                    <h2 className='text-center'>My Booking List</h2>
                    <div className="orderlisting_wrpr">
                        {loading ? (
                            <Skeleton count={5} height={40} />
                        ) : (
                            <>
                                {upcomingBookings.length > 0 && (
                                    <>
                                        <h3>Upcoming Bookings</h3>
                                        {renderTable(upcomingBookings)}
                                    </>
                                )}

                                {archiveBookings.length > 0 && (
                                    <>
                                        <h3>Archive Bookings</h3>
                                        {renderTable(archiveBookings, true)}
                                    </>
                                )}

                                {bookList?.length === 0 && (
                                    <div className="text-center notfound">No Booking found.</div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingListing;
