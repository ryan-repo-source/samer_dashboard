import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ComunityListing from '../components/ComunityListing';
import Skeleton from 'react-loading-skeleton';
import { useAuthContext } from '../context/authContext';
import { toast, ToastContainer } from 'react-toastify';

const LiveFeed = () => {
    const { allCommunities, loading, getCommunties, getAuth, isSubscriptionActive } = useAuthContext();
    const user = getAuth();

    if (!isSubscriptionActive()) {
        toast.info('Upgrade your subscription to unlock chat and full social media features.');
    }

    useEffect(() => {
        getCommunties();
    }, []);

    return (
        <div className="dashboar_page-content live-feed-page">
            <div className="row">
                {loading ? (
                    [...Array(2)].map((_, idx) => (
                        <div className="col-md-6" key={idx}>
                            <div className="feed-box mb-4">
                                <div className="feed-image">
                                    <Skeleton height={170} style={{ display: 'block', marginBottom: '-30px' }} />
                                </div>
                                <div className="feed-content">
                                    <ul className="fead-prf-list">
                                        <li>
                                            <div className="feed-img" style={{ display: 'flex', alignItems: 'end', gap: '10px' }}>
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
                        </div>
                    ))
                ) : (
                    allCommunities?.map((community, index) => (
                        <div className="col-md-6 feed_parent" key={index}>
                            {
                                !isSubscriptionActive() ? <span className='feed_box_overlay'></span> : false
                            }
                            <Link to={`/dashboard/community/${community.group_id}`} className='feed-box mb-4'>
                                <div className="feed-image">
                                    <img
                                        src={`${process.env.REACT_APP_SITE_URL}${community.group?.cover_photo || ''}`}
                                        className="feed-img-1"
                                        alt="Cover"
                                        onError={(e) => e.target.style.display = 'none'}
                                        style={{ height: "170px" }}
                                    />
                                </div>
                                <div className="feed-content">
                                    <ul className="fead-prf-list">
                                        <li>
                                            <div className="feed-img">
                                                <img
                                                    src={`${process.env.REACT_APP_SITE_URL}${community.group?.profile_picture || ''}`}
                                                    className="fp-1"
                                                    alt="Profile"
                                                    onError={(e) => e.target.style.display = 'none'}
                                                />
                                                <h6>
                                                    Member since {
                                                        new Date(community.created_at).toLocaleDateString('en-US', {
                                                            year: 'numeric',
                                                            month: 'long'
                                                        })
                                                    }
                                                </h6>
                                            </div>
                                            <div className="feed-info mb-4">
                                                <h4>{community.group?.name}</h4>
                                                <Link to="">{community.group?.privacy || 'Private'} community</Link>
                                                <Link to=""><i className="fas fa-circle" /> {community.role}</Link>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </Link>
                        </div>
                    ))
                )}
            </div>
            <ToastContainer position="top-right" autoClose={3000} />
        </div >
    );
};

export default LiveFeed;
