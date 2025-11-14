import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom'
// import ComunityListing from '../components/ComunityListing';
// import SimilarComunityList from '../components/SimilarComunityList';
// import FriendsList from '../components/FriendsList';
import axios from 'axios';
import { useAuthContext } from '../context/authContext';
// import secureLocalStorage from 'react-secure-storage';
import { toast, ToastContainer } from 'react-toastify';
import PostRequest from '../components/PostRequest';
// import Skeleton from 'react-loading-skeleton';
import GetPostRequest from '../components/GetPostRequest';
import Skeleton from 'react-loading-skeleton';
// import ComunityListing from '../components/ComunityListing';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import ComunityListing from '../components/ComunityListing';
import { useChatContext } from '../context/chatContext';
import secureLocalStorage from 'react-secure-storage';

dayjs.extend(relativeTime);
const CommunityDetail = () => {

    const [activeTab, setActiveTab] = useState('activity');
    const handleClick = (e, tab) => {
        e.preventDefault();
        setActiveTab(tab);
    };

    const { id } = useParams();
    const [getCom, setGetCom] = useState(null);
    const { getAuth } = useAuthContext();
    const user = getAuth();

    const comunityData = async () => {
        if (!user?.id || !id) {
            console.warn("User ID or Group ID is missing.");
            return;
        }
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}get-community`, {
                user_id: user.id,
                group_id: id
            });
            if (res.data.status === true && res.data.code === 200) {
                setGetCom(res.data.data);
            } else {
                toast.error('Community Not Found')
            }
        } catch (error) {
            console.error('Community Data Error:', error);
        }
    };

    const [postList, setPostList] = useState([]);
    const [groupsData, setGroupsData] = useState([]);
    const [loadingMembers, setLoadingMembers] = useState(true);

    const getPostReq = async () => {
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}get-post-request`, {
                group_id: id,
                user_id: user?.id,
            });

            if (res.data.status === true && res.data.code === 200) {
                setPostList(res.data.data);
            }
        } catch (err) {
            console.error("Get posts error", err);
        }
    };

    const getgroups = async () => {
        setLoadingMembers(true);
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}groups/get`, {
                group_id: id,
            });

            if (res.data.status === true && res.data.code === 200) {
                setGroupsData(res.data.data.membership);
            }
        } catch (err) {
            console.error("Get posts error", err);
        } finally {
            setLoadingMembers(false);
        }
    };

    useEffect(() => {
        comunityData();
        getPostReq();
        getgroups();
    }, [id]);

    const { handleOpenRoom, handleUserRoom } = useChatContext();
    const navigate = useNavigate();

    const handleStartGroupChat = () => {
        const grp_id = getCom?.group.id;
        const grp = getCom?.group;
        handleOpenRoom(grp_id, grp);
        navigate(`/dashboard/chat?type=group&group_id=${grp_id}`);
    };

    const handleStartUserChat = (userid, chatUser, grp_id) => {
        handleUserRoom(userid, chatUser, grp_id);
        window.location.replace(`/dashboard/chat?type=user&user_id=${userid}&group_id=${grp_id}`);
    };

    return (
        <div className="dashboar_page-content live-feed-page">
            <div className="row">
                {
                    getCom === null ? <div className="feed-head">
                        <Skeleton height={50} width={500} style={{ marginBottom: "20px" }} />
                    </div> : <div className="feed-head">
                        <h3>{getCom.group.name}</h3>
                    </div>
                }
                <div className="col-xl-9 col-lg-9">
                    {
                        getCom === null ? (
                            <div className="feed-box">
                                <div className="feed-image">
                                    <Skeleton height={170} style={{ display: 'block', marginBottom: '-30px' }} />
                                </div>
                                <div className="feed-content">
                                    <ul className="fead-prf-list">
                                        <li>
                                            <div className="feed-img" style={{ display: 'flex', alignItems: 'end' }}>
                                                <Skeleton width={60} height={60} />
                                                <div>
                                                    <Skeleton width={120} height={15} />
                                                </div>
                                            </div>
                                            <div className="feed-info" style={{ marginTop: '10px' }}>
                                                <Skeleton width={180} height={15} />
                                                <Skeleton width={120} height={15} />
                                            </div>
                                        </li>
                                    </ul>
                                    <ul className="fead-bottom" style={{ display: 'flex', gap: '10px', marginTop: '20px', paddingTop: '10px', marginBottom: '20px', paddingLeft: '20px' }}>
                                        <Skeleton width={70} height={40} />
                                        <Skeleton width={70} height={40} />
                                    </ul>
                                </div>
                            </div>
                        ) : (
                            <div className="feed-box">
                                <div className="feed-image">
                                    <img src={`${process.env.REACT_APP_SITE_URL}${getCom.group.cover_photo}`} className="feed-img-1" alt />
                                </div>
                                <div className="feed-content">
                                    <ul className="fead-prf-list">
                                        <li>
                                            <div className="feed-img">
                                                <img src={`${process.env.REACT_APP_SITE_URL}${getCom.group.profile_picture}`} className="fp-1" alt />
                                                <h6>Member since {new Date(getCom.created_at).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long'
                                                })}</h6>
                                            </div>
                                            <div className="feed-info">
                                                <h4>{getCom.group.name}</h4>
                                                <Link to="">{getCom.group.privacy} community</Link>
                                                <Link to=""><i className="fas fa-circle" />{getCom.role}</Link>
                                            </div>
                                            <button onClick={handleStartGroupChat} className='chat_btn'>
                                                Start group chat <i class="fa-solid fa-comments"></i>
                                            </button>
                                        </li>
                                    </ul>
                                    <ul className="fead-bottom">
                                        <li style={{ marginRight: '10px' }}>
                                            <a href="#" onClick={(e) => handleClick(e, 'activity')} style={{ color: activeTab === 'activity' ? 'blue' : 'black' }}>
                                                Activity
                                            </a>
                                        </li>
                                        <li style={{ marginRight: '10px' }}>
                                            <a href="#" onClick={(e) => handleClick(e, 'about')} style={{ color: activeTab === 'about' ? 'blue' : 'black' }}>
                                                About
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        )
                    }
                    <div className="group-post-box">
                        <div className="row">
                            <div className="col-xl-2 col-lg-3">
                                <div className="group-post-image">
                                    {
                                        !user.photo || user.photo === "https://samerchoucairconsulting.net/backend/"
                                            ? <span className='profile_img'>{user.fname[0]}{user.lname[0]}</span>
                                            : <img src={user.photo} alt="" />
                                    }
                                </div>
                            </div>
                            <div className="col-xl-10 col-lg-9">
                                <PostRequest groupId={id} onPostCreated={getPostReq} />
                            </div>
                        </div>
                    </div>
                    <div style={{ marginTop: '20px' }}>
                        {activeTab === 'activity' &&
                            <GetPostRequest groupId={id} posts={postList} />
                        }
                        {activeTab === 'about' &&
                            <div className='about-fold'>
                                <h2>About Us</h2>
                                <p>{getCom.group.description}</p>
                            </div>
                        }
                        {/* {activeTab === 'forum' &&
                            <div className='forum-container'>
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Forum</th>
                                            <th>Topics</th>
                                            <th>Posts</th>
                                            <th>Last Post</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>
                                                <a class="forum-info" href="#" data-discover="true">
                                                    <div class="icon"><i class="far fa-comments"></i></div>
                                                    <div>
                                                        <div class="title">Samer Choucair</div>
                                                        <div class="desc">Samer Choucair</div>
                                                    </div>
                                                </a>
                                            </td>
                                            <td>5</td>
                                            <td>9</td>
                                            <td class="no-topics"><a href="#" data-discover="true">Alexandra</a>15 days ago</td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a class="forum-info" href="#" data-discover="true">
                                                    <div class="icon"><i class="far fa-comments"></i></div>
                                                    <div>
                                                        <div class="title">Samer Choucair</div>
                                                        <div class="desc">Samer Choucair</div>
                                                    </div>
                                                </a>
                                            </td>
                                            <td>1</td>
                                            <td>1</td>
                                            <td class="no-topics"><a href="#" data-discover="true">Ryan</a>1 month ago</td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a class="forum-info" href="#" data-discover="true">
                                                    <div class="icon"><i class="far fa-comments"></i></div>
                                                    <div>
                                                        <div class="title">Samer Choucair</div>
                                                        <div class="desc">Samer Choucair</div>
                                                    </div>
                                                </a>
                                            </td>
                                            <td>0</td>
                                            <td>0</td>
                                            <td class="no-topics">No Topics</td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <a class="forum-info" href="#" data-discover="true">
                                                    <div class="icon"><i class="far fa-comments"></i></div>
                                                    <div>
                                                        <div class="title">Samer Choucair</div>
                                                        <div class="desc">Samer Choucair</div>
                                                    </div>
                                                </a>
                                            </td>
                                            <td>15</td>
                                            <td>20</td>
                                            <td class="no-topics"><a href="#" data-discover="true">Ryan</a>1 month ago</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        }
                        {activeTab === 'members' &&
                            <div className='member-main'>
                                <div className='row'>
                                    <div className='col-lg-3'>
                                        <div className='member-box'>
                                            <Link to="#">
                                                <img src="/dashboard/images/member1.jpg" class="fp-1"></img>
                                                <h5>John Doe</h5>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className='col-lg-3'>
                                        <div className='member-box'>
                                            <Link to="#">
                                                <img src="/dashboard/images/member2.jpg" class="fp-1"></img>
                                                <h5>Jane Smith</h5>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className='col-lg-3'>
                                        <div className='member-box'>
                                            <Link to="#">
                                                <img src="/dashboard/images/member3.webp" class="fp-1"></img>
                                                <h5>James Miller</h5>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className='col-lg-3'>
                                        <div className='member-box'>
                                            <Link to="#">
                                                <img src="/dashboard/images/member4.jpg" class="fp-1"></img>
                                                <h5>Emily Johnson</h5>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className='col-lg-3'>
                                        <div className='member-box'>
                                            <Link to="#">
                                                <img src="/dashboard/images/member5.jpg" class="fp-1"></img>
                                                <h5>Michael Brown</h5>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className='col-lg-3'>
                                        <div className='member-box'>
                                            <Link to="#">
                                                <img src="/dashboard/images/member6.jpg" class="fp-1"></img>
                                                <h5>Olivia Davis</h5>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className='col-lg-3'>
                                        <div className='member-box'>
                                            <Link to="#">
                                                <img src="/dashboard/images/member7.jpg" class="fp-1"></img>
                                                <h5>William Garcia</h5>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className='col-lg-3'>
                                        <div className='member-box'>
                                            <Link to="#">
                                                <img src="/dashboard/images/member8.jpg" class="fp-1"></img>
                                                <h5>Benjamin Lee</h5>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        }
                        {activeTab === 'events' &&
                            <div className="dashboard-events">
                                <h2 className="section-title">Events</h2>
                                <div className="event-list">
                                    <Link to="#">
                                        <div className="event-box">
                                            <div className="event-img">
                                                <img src="/dashboard/images/exp3.jpg" className="event-1" alt />
                                            </div>
                                            <div className="event-text">
                                                <h4>Lorem ipsum</h4>
                                                <p>Date: 20 Jan 2025</p>
                                                <p>Venue: House no.781</p>
                                                <div className="event-proflie">
                                                    <img src="/dashboard/images/member1.jpg" className="event-prf" alt />
                                                    <span>John Smith</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="event-date">
                                            <p>1 Day ago</p>
                                        </div>
                                    </Link>
                                    <Link to="#">
                                        <div className="event-box">
                                            <div className="event-img">
                                                <img src="/dashboard/images/exp3.jpg" className="event-1" alt />
                                            </div>
                                            <div className="event-text">
                                                <h4>Lorem ipsum</h4>
                                                <p>Date: 20 Jan 2025</p>
                                                <p>Venue: House no.781</p>
                                                <div className="event-proflie">
                                                    <img src="/dashboard/images/member1.jpg" className="event-prf" alt />
                                                    <span>John Smith</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="event-date">
                                            <p>1 Day ago</p>
                                        </div>
                                    </Link>
                                    <Link to="#">
                                        <div className="event-box">
                                            <div className="event-img">
                                                <img src="/dashboard/images/exp3.jpg" className="event-1" alt />
                                            </div>
                                            <div className="event-text">
                                                <h4>Lorem ipsum</h4>
                                                <p>Date: 20 Jan 2025</p>
                                                <p>Venue: House no.781</p>
                                                <div className="event-proflie">
                                                    <img src="/dashboard/images/member1.jpg" className="event-prf" alt />
                                                    <span>John Smith</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="event-date">
                                            <p>1 Day ago</p>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        } */}
                    </div>
                </div>
                <div className='col-xl-3 col-lg-3'>
                    <div className='right_sidebar_sticky'>
                        <div className="comunity-box">
                            <div className="comunity-head">
                                <h3>Community Groups</h3>
                            </div>
                            <ComunityListing />
                        </div>
                        <div className='members_box'>
                            <h3>Members</h3>
                            <div className='members_inside_wrp'>
                                {loadingMembers ? (
                                    Array(3).fill().map((_, index) => (
                                        <ul key={index}>
                                            <li>
                                                <Skeleton circle width={40} height={40} />
                                            </li>
                                            <li>
                                                <h4><Skeleton width={120} /></h4>
                                                <p><Skeleton width={100} /></p>
                                            </li>
                                        </ul>
                                    ))
                                ) : (
                                    groupsData
                                        ?.filter(usr_itm => usr_itm.user.id !== user.id)
                                        .map((usr_itm, idx) => (
                                            <ul key={idx}>
                                                <li>
                                                    {usr_itm.user.photo === null
                                                        ? <span className='profile_img'>
                                                            {usr_itm.user.first_name[0]}{usr_itm.user.last_name[0]}
                                                        </span>
                                                        : <img
                                                            src={`https://samerchoucairconsulting.net/backend/${usr_itm.user.photo}`}
                                                            className="feed-img-1"
                                                            alt=""
                                                        />
                                                    }
                                                </li>
                                                <li>
                                                    <h4>{usr_itm.user.first_name} {usr_itm.user.last_name}</h4>
                                                    <p>Registered {dayjs(usr_itm.user.created_at).fromNow()}</p>
                                                    <span onClick={() => handleStartUserChat(usr_itm.user.id, usr_itm.user, usr_itm.group_id)}
                                                    >
                                                        <i className="fa-solid fa-comments"></i>
                                                    </span>
                                                </li>
                                            </ul>
                                        ))

                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer position="top-right" autoClose={3000} />
        </div >
    )
}

export default CommunityDetail