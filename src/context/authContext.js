import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";
import secureLocalStorage from "react-secure-storage";
import { toast } from "react-toastify";

const AppContext = createContext();


const AppProvider = ({ children }) => {

    const renderHTML = (escapedHTML) => React.createElement("div", { dangerouslySetInnerHTML: { __html: escapedHTML } });

    const getAuth = () => {
        return JSON.parse(secureLocalStorage.getItem('user') || null);
    };

    const user = getAuth();
    const [allCommunities, setAllCommunities] = useState(null);
    const [loading, setLoading] = useState(true);
    const [settings, setSettings] = useState('');
    const [bookList, setBookList] = useState([]);
    const [orders, setOrders] = useState([]);
    const [bookingDone, setBookingDone] = useState(false);
    const [isBookingChecked, setIsBookingChecked] = useState(false);

    const getBookList = async () => {
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}get-booking-listing`, { user_id: user.id });
            const bookings = res.data.bookings || [];
            setBookList(bookings);
            if (bookings.length > 0) {
                setBookingDone(true);
                secureLocalStorage.setItem('bookingDone', true);
                secureLocalStorage.setItem('bookingConfirm', JSON.stringify(bookings[0]));
            } else {
                setBookingDone(false);
                secureLocalStorage.removeItem('bookingDone');
                secureLocalStorage.removeItem('bookingConfirm');
            }
        } catch (error) {
            console.error('Error fetching Booking Listing:', error);
        } finally {
            setLoading(false);
            setIsBookingChecked(true);
        }
    };

    useEffect(() => {
        if (user?.id) {
            getBookList();
        }
    }, [user?.id]);

    const getOrders = async () => {
        setLoading(true);
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}order-listing`, {
                user_id: user.id
            });
            setOrders(res.data.orders || []);
        } catch (error) {
            console.error('Error fetching Orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const getCommunties = async () => {
        try {
            const res = await axios.get(`${process.env.REACT_APP_API_URL}get-communities?user_id=${user.id}`);
            if (res.status === 200 && res.data.code === 200) {
                setAllCommunities(res.data.data);
            } else {
                toast.error(res.data.message || 'Failed to fetch communities.');
            }
        } catch (error) {
            console.error('Communities error:', error);
            toast.error('Something went wrong while fetching communities.');
        } finally {
            setLoading(false);
        }
    };

    const getSettings = async () => {
        try {
            const response = await axios.get(`${process.env.REACT_APP_API_URL}get-settings`);
            setSettings(response.data.data)
        } catch (error) {
            console.error('Error fetching Content:', error);
        }
    }

    useEffect(() => {
        getSettings();
        getOrders();
    }, []);

    useEffect(() => {
        if (orders.length > 0) {
            const userData = JSON.parse(secureLocalStorage.getItem("user"));
            if (userData) {
                const sub_exp = new Date(orders[0].subscription_expiry);
                userData.sub_expires = sub_exp.toISOString();
                secureLocalStorage.setItem("user", JSON.stringify(userData));
                getAuth(userData);
            }
        }
    }, [orders]);

    const isSubscriptionActive = () => {
        if (!user?.sub_expires) return false;
        const now = new Date();
        const expiry = new Date(user?.sub_expires);
        return expiry > now;
    };

    const isSubscriptionRunning = () => {
        if (user?.sub_status !== 1) return false;
        if (!user?.sub_expires) return false;
        const now = new Date();
        const expiry = new Date(user.sub_expires);
        return expiry > now;
    };

    return (
        <AppContext.Provider value={{ getAuth, renderHTML, allCommunities, loading, getCommunties, settings, bookingDone, setBookingDone, bookList, isBookingChecked, orders, getOrders, isSubscriptionActive, isSubscriptionRunning }}>
            {children}
        </AppContext.Provider>
    );
};

const useAuthContext = () => useContext(AppContext);

export { AppProvider, AppContext, useAuthContext };
