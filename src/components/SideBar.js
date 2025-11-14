import React from 'react'
import { Link, useLocation } from 'react-router-dom';
import secureLocalStorage from 'react-secure-storage';
import { useAuthContext } from '../context/authContext';
import Skeleton from 'react-loading-skeleton';

const SideBar = () => {

    const location = useLocation();
    const isActive = (path) => location.pathname === path ? 'active' : '';

    const Logout = (e) => {
        e.preventDefault();
        secureLocalStorage.removeItem('user');
        window.location.replace('/login');
    };

    const { settings, bookingDone } = useAuthContext();

    return (
        <section className="side_bar">
            <div className="side-bar-logo">
                <Link to="/dashboard/">
                    {
                        !settings?.logo ? (
                            <Skeleton width="100%" height={45} />
                        ) : <img src={`${settings.logo}`} className="home-logo" alt />
                    }
                </Link>
            </div>
            <div className="side-bar-list">
                <ul className="slidebar_menu" id="menu">
                    <li>
                        <a href="/"><i class="fa-solid fa-globe"></i> Visit Website </a>
                    </li>
                    <li>
                        <Link to="/dashboard/" className={isActive('/dashboard/')}><i class="fa-solid fa-house"></i> Dashboard </Link>
                    </li>
                    <li>
                        <Link to="/dashboard/booking" className={isActive('/dashboard/booking')}><img src="/dashboard/images/sd-2.png" className="sd-1" alt="img" /> Booking </Link>
                    </li>
                    <li>
                        <Link to="/dashboard/booking-list" className={isActive('/dashboard/booking-list')}><img src="/dashboard/images/sd-2.png" className="sd-1" alt="img" /> Booking History </Link>
                    </li>
                    <li>
                        <Link to="/dashboard/subscription" className={isActive('/dashboard/subscription')}><i class="fa-solid fa-star"></i> Subscription </Link>
                    </li>
                    <li>
                        <Link to="/dashboard/orders" className={isActive('/dashboard/orders')}><i class="fa-solid fa-star"></i> Subscription History </Link>
                    </li>
                    {bookingDone && (
                        <>
                            <li>
                                <Link to="/dashboard/live-feed" className={isActive('/dashboard/live-feed')}>
                                    <img src="/dashboard/images/sd-3.png" className="sd-1" alt="img" /> Live Feed
                                </Link>
                            </li>
                            <li>
                                <Link to="/dashboard/chat" className={isActive('/dashboard/chat')}>
                                    <img src="/dashboard/images/sd-1.png" className="sd-1" alt="img" /> Chat Room
                                </Link>
                            </li>
                        </>
                    )}
                </ul>
                <div className="logout-box">
                    <Link to="javascript:;" onClick={Logout}><i className="fa-solid fa-arrow-right-from-bracket" /></Link>
                </div>
            </div>
        </section>

    )
}

export default SideBar
