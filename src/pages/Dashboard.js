import React, { useEffect, useState } from 'react'
import BarChart from '../components/Charts/BarChart'
import { useAuthContext } from '../context/authContext';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import Skeleton from 'react-loading-skeleton';
import { Link } from 'react-router-dom';

dayjs.extend(relativeTime);
const Dashboard = () => {

    const { getAuth, loading, bookList, orders } = useAuthContext();
    const user = getAuth();
    const [now, setNow] = useState(new Date());

    const upcomingBookings = bookList?.filter(b =>
        new Date(`${b.booking_date}T${b.booking_slot}`) > now
    ) || [];

    console.log(user)

    return (
        <div className="dashboar_page-content home-page">
            <div className="row">
                <div className="col-xl-8 col-lg-8">
                    <div className="welcome-box">
                        <h3>welcome {user.fname} {user.lname}</h3>
                        <p>Our story begins with Samer, a highly regarded figure in Riyadh’s business and investment landscape. With over 20 years of experience in private wealth management, real estate investment, and capital markets across the Middle East - particularly Saudi Arabia - Samer has built a reputation as a trusted advisor and strategic partner for high-value investors.</p>
                    </div>
                    <div className="expertise-box">
                        <div className="expertise-head">
                            <h3>Our Expertise</h3>
                        </div>
                        <div className="row exprow">
                            <div className="col-xl-4 col-lg-4">
                                <div className="expr-box">
                                    <div className="expr-image">
                                        <img src="/dashboard/images/about-mission.png" className="expr-1" alt />
                                    </div>
                                    <div className="expr-text">
                                        <h4>Strategic Capital Advisory</h4>
                                        <p>Partner with us for discreet, compliant capital allocation strategies that empower royal families and high-net-worth clients in the USA and KSA.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-4">
                                <div className="expr-box">
                                    <div className="expr-image">
                                        <img src="/dashboard/images/our-services-2.png" className="expr-1" alt />
                                    </div>
                                    <div className="expr-text">
                                        <h4>Family Business Consulting</h4>
                                        <p>Secure your family legacy with expert succession planning and tailored consulting services designed for family enterprises in the USA and KSA.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-4">
                                <div className="expr-box">
                                    <div className="expr-image">
                                        <img src="/dashboard/images/our-services-3.png" className="expr-1" alt />
                                    </div>
                                    <div className="expr-text">
                                        <h4>Strategic Consultation</h4>
                                        <p>Navigate business restructuring and post-deal integration confidently with our strategic guidance focused on sustainability and operational excellence in the USA and KSA.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-4 col-lg-4">
                    <div className="schedule-box">
                        <div className="schedule-head">
                            <h3>My Booking schedule</h3>
                        </div>
                        <div className="schedule-list">
                            <div className="row">
                                <div className="col-xl-12 col-lg-12">
                                    <div className="sch-day">
                                        {loading ? (
                                            <>
                                                <Skeleton height={50} style={{ marginBottom: '10px' }} />
                                                <Skeleton height={50} style={{ marginBottom: '10px' }} />
                                                <Skeleton height={50} style={{ marginBottom: '10px' }} />
                                            </>
                                        ) : upcomingBookings.length === 0 ? (
                                            <p className='not_found mt-0'>No bookings found</p>
                                        ) : (
                                            [...upcomingBookings]
                                                .sort((a, b) => new Date(a.booking_date) - new Date(b.booking_date))
                                                .map((item, index) => {
                                                    const formattedDate = dayjs(item.booking_date).format('DD, MMM YYYY');
                                                    const formattedTime = dayjs(`2025-01-01T${item.booking_slot}`).format('hh:mm A');
                                                    return (
                                                        <>
                                                            <div key={index} className="sch-time-box">
                                                                <h5>{formattedDate} <span>{formattedTime}</span></h5>
                                                                <p>Booking Status <Link to={`/dashboard/booking-detail/${item.id}`}> {item.status}</Link></p>
                                                            </div>
                                                        </>
                                                    );
                                                })
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='schedule-box mt-4'>
                        <div className="schedule-head">
                            <h3>My Subscription</h3>
                        </div>
                        {
                            loading ? (
                                <div className='package_box_wrpr'>
                                    <Skeleton height={150} />
                                </div>
                            ) : (orders && orders.length === 0) ? (
                                <p className='not_found mt-0'>No Subscription found</p>
                            ) : (
                                [...Array(orders[0])]?.map((item, index) => (
                                    <div className='package_box_wrpr' key={item.id || index}>
                                        <span>${item.package.price}</span>
                                        <h4>{item.package?.name}</h4>
                                        {item?.subscription_expiry ? (
                                            new Date(item.subscription_expiry) > new Date() ? (
                                                <p className="subscription_valid_wrp mt-0">
                                                    valid until (
                                                    {new Date(item.subscription_expiry).toLocaleString("en-US", {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}
                                                    )
                                                </p>
                                            ) : (
                                                <p className="subscription_expired_wrp my-3">
                                                    Subscription expired
                                                </p>
                                            )
                                        ) : null}
                                        <Link to={`orders/${item.id}`}>View Status</Link>
                                    </div>
                                ))
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
