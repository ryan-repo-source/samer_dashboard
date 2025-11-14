import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthContext } from '../context/authContext';
import { toast, ToastContainer } from 'react-toastify';
import Skeleton from 'react-loading-skeleton';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

const ComunityListing = () => {

    const { allCommunities, loading, getCommunties } = useAuthContext();

    useEffect(() => {
        getCommunties();
    }, []);

    return (
        <ul className="comunity-list">
            {loading ? (
                Array(2).fill().map((_, index) => (
                    <li key={index}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingLeft: '10px', }}>
                            <Skeleton height={60} width={60} circle />
                            <div>
                                <Skeleton width={150} height={15} />
                                <Skeleton width={100} height={12} />
                            </div>
                        </div>
                    </li>
                ))
            ) : allCommunities && allCommunities.length > 0 ? (
                allCommunities.map((community, index) => (
                    <li key={community.id || index}>
                        <Link to={`/dashboard/community/${community.group_id}`}>
                            <img
                                src={`${process.env.REACT_APP_SITE_URL}${community.group.profile_picture}`}
                                className="cm-1"
                                alt={community.name}
                            />
                            <div>
                                <span>{community.group.name}</span>
                                <p>Created {dayjs(community.created_at).fromNow()}</p>
                            </div>
                        </Link>
                    </li>
                ))
            ) : (
                <li>No communities found.</li>
            )}
        </ul >

    );
};

export default ComunityListing;
