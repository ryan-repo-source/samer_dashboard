import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { useAuthContext } from '../context/authContext';
import secureLocalStorage from 'react-secure-storage';
import { useChatContext } from '../context/chatContext';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
dayjs.extend(relativeTime);

const Header = () => {
    const [dropDown, setDropDown] = useState(null);

    const Logout = (e) => {
        e.preventDefault();
        secureLocalStorage.removeItem('user');
        window.location.replace('/login');
    };

    const { getAuth } = useAuthContext();
    const user = getAuth();

    const { msgNotification, getNotification, handleUserRoom } = useChatContext();

    const handleStartUserChat = (userid, grp_id) => {
        handleUserRoom(userid, grp_id);
        window.location.replace(`/dashboard/chat?type=user&user_id=${userid}&group_id=${grp_id}`);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            getNotification();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div className="search-nav">
                <div className="row">
                    <div className="col-xl-6 col-lg-6 col-md-6">
                        {/* <div className="header-search">
                            <button type="button"><i className="fa-solid fa-magnifying-glass" /></button>
                            <input type="search" placeholder="Search..." name="search" id />
                        </div> */}
                    </div>
                    <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="header-profile-box">
                            <ul className="header-profile-list">
                                <li>
                                    <div className="notification-box">
                                        <a href="#" className="mailbox"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                dropDown !== 'noti' ? setDropDown('noti') : setDropDown(null);
                                            }}>
                                            <i className="fa-regular fa-bell" />
                                            <span>{msgNotification.length}</span>
                                        </a>
                                        {msgNotification.length > 0 && (
                                            <ul className={`notification-messages-list ${dropDown !== 'noti' && 'd-none'}`}>
                                                {msgNotification.map((noti_itm) => (
                                                    <li key={noti_itm.id || noti_itm.time} onClick={() => handleStartUserChat(noti_itm.user_id, noti_itm.group_id)}>
                                                        <Link to="">
                                                            <div className="notification-img">
                                                                {noti_itm.image === "" ? (
                                                                    <span className="profile_img">{noti_itm.user_name[0]}</span>
                                                                ) : (
                                                                    <img
                                                                        src={`https://samerchoucairconsulting.net/backend/${noti_itm.image}`}
                                                                        alt=""
                                                                    />
                                                                )}
                                                                <h4>{noti_itm.user_name}</h4>
                                                            </div>
                                                            <div className="notification-info">
                                                                <h6>{noti_itm.message}</h6>
                                                                <span>{dayjs(noti_itm.time).fromNow()}</span>
                                                            </div>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </li>
                                <li>
                                    <div className="user-profile-box" onClick={(e) => {
                                        e.preventDefault();
                                        dropDown !== 'info' ? setDropDown('info') : setDropDown(null);
                                    }}>
                                        <div className="user-profile-img">
                                            {
                                                !user.photo || user.photo === "https://samerchoucairconsulting.net/backend/"
                                                    ? <span className='profile_img'>{user.fname[0]}{user.lname[0]}</span>
                                                    : <img src={user.photo} alt="" />
                                            }
                                        </div>
                                        <div className="user-profile-info">
                                            <h4>{user.fname} {user.lname} <span>profile</span>
                                                <i className="fa-solid fa-angle-down" />
                                            </h4>
                                        </div>
                                    </div>
                                    <div className={`user-profile-dropdown ${dropDown !== 'info' && 'd-none'}`}>
                                        <Link to="/dashboard/profile">Profile</Link>
                                        <Link to="javascript:;" onClick={Logout}>Logout</Link>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header
