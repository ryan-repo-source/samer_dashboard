import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import 'react-loading-skeleton/dist/skeleton.css';
import 'react-toastify/dist/ReactToastify.css';
import Layout from './Layout';
import Notfound from './pages/Notfound';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import Chat from './pages/Chat';
import LiveFeed from './pages/LiveFeed';
import Packages from './pages/Packages';
import Thankyou from './pages/Thankyou';
import OrderListing from './pages/OrderListing';
import OrderDetail from './pages/OrderDetail';
import BookingListing from './pages/BookingListing';
import BookingDetail from './pages/BookingDetail';
import CommunityDetail from './pages/CommunityDetail';
import Profile from './pages/Profile';
import { useAuthContext } from './context/authContext';

const RouteChangeTracker = () => {
    const location = useLocation();
    useEffect(() => {
        NProgress.configure({ showSpinner: true, speed: 500 });
        NProgress.start();
        const timer = setTimeout(() => NProgress.done(), 400);
        return () => clearTimeout(timer);
    }, [location]);
    return null;
};

const PrivateRoute = ({ children }) => {
    const { getAuth, bookingDone, isBookingChecked } = useAuthContext();
    const auth = getAuth();

    if (!auth) {
        return window.location.replace("/login");
    }

    if (!isBookingChecked) {
        return null;
    }

    if (!bookingDone && window.location.pathname !== "/dashboard/booking") {
        return window.location.replace("/dashboard/booking");
    }
    return children;
};

const SubscriptionRoute = ({ children }) => {
    const { isSubscriptionActive } = useAuthContext();

    if (!isSubscriptionActive()) {
        return <Navigate to="/dashboard/subscription" replace />;
    }

    return children;
};

function App() {
    const { settings } = useAuthContext();
    useEffect(() => {
        const linkElement = document.querySelector('link[rel="icon"]');
        if (linkElement) {
            linkElement.href = `${settings?.favicon}`;
        }
    }, [settings]);

    return (
        <>
            <RouteChangeTracker />
            <Routes>
                <Route path="/dashboard" element={<PrivateRoute><Layout /></PrivateRoute>}>
                    <Route index element={<Dashboard />} />
                    <Route path="booking" element={<Booking />} />
                    <Route path="chat" element={<PrivateRoute><SubscriptionRoute><Chat /></SubscriptionRoute></PrivateRoute>} />
                    <Route path="live-feed" element={<PrivateRoute><LiveFeed /></PrivateRoute>} />
                    <Route path="subscription" element={<Packages />} />
                    <Route path="thankyou" element={<Thankyou />} />
                    <Route path="orders" element={<OrderListing />} />
                    <Route path="orders/:id" element={<OrderDetail />} />
                    <Route path="booking-list" element={<BookingListing />} />
                    <Route path="booking-detail/:id" element={<BookingDetail />} />
                    <Route path="community/:id" element={<CommunityDetail />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="*" element={<Notfound />} />
                </Route>
                <Route path="*" element={<Notfound />} />
            </Routes>
        </>
    );
}

export default App;
