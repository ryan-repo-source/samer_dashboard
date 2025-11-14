import React, { useEffect, useState } from 'react';
import { useAuthContext } from '../context/authContext';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const OrderListing = () => {

    const { loading, orders } = useAuthContext();

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    return (
        <div className="dashboar_page-content orderlisting_page">
            <div className="row">
                <div className="col-lg-12">
                    <h2>My Payment History</h2>
                    <div className="orderlisting_wrpr">
                        <table className="table modern-table">
                            <thead>
                                <tr>
                                    <th>Package</th>
                                    <th>Payment Date</th>
                                    <th>Amount</th>
                                    <th>Invoice</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading
                                    ? [...Array(4)].map((_, index) => (
                                        <tr key={index}>
                                            <td><Skeleton width={100} /></td>
                                            <td><Skeleton width={120} /></td>
                                            <td><Skeleton width={80} /></td>
                                            <td><Skeleton width={50} /></td>
                                        </tr>
                                    ))
                                    : orders?.length > 0
                                        ? orders.map((ordr, index) => {
                                            const hasValidData = ordr?.package?.name && ordr?.amount;
                                            if (!hasValidData) return null;
                                            return (
                                                <tr key={index}>
                                                    <td>{ordr.package.name}</td>
                                                    <td>{formatDate(ordr.created_at)}</td>
                                                    <td>${ordr.amount}</td>
                                                    <td>
                                                        <Link to={`/dashboard/orders/${ordr.id}`}>view <i className="fa-solid fa-eye"></i></Link>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                        : (
                                            <tr>
                                                <td colSpan="4" className="text-center notfound">
                                                    No orders found.
                                                </td>
                                            </tr>
                                        )
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderListing;
