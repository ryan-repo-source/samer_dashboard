import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuthContext } from '../context/authContext';
import axios from 'axios';
import Skeleton from 'react-loading-skeleton';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const OrderDetail = () => {
    const { getAuth } = useAuthContext();
    const user = getAuth();
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    const getOrderDetail = async () => {
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}order-detail`, {
                user_id: user.id,
                id: parseInt(id)
            });
            setOrder(res.data?.orders || null);
        } catch (error) {
            console.error('Error fetching order detail:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getOrderDetail();
    }, [id]);

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatAmount = (amount) => {
        return `$${parseFloat(amount).toFixed(2)}`;
    };

    const downloadInvoice = () => {
        if (!order) return;

        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();

        doc.setFontSize(20);
        doc.text('Subscription Invoice', pageWidth - 14, 22, { align: 'right' });
        doc.setFontSize(12);
        doc.text(`Invoice #${order.id}`, pageWidth - 14, 30, { align: 'right' });
        doc.text(`Invoice Date: ${formatDate(order.created_at)}`, pageWidth - 14, 36, { align: 'right' });
        doc.text(`Status: ${order.payment_status}`, pageWidth - 14, 42, { align: 'right' });
        doc.setFontSize(20);
        doc.text('Samer Choucair Consulting', 14, 22);
        doc.setFontSize(12);
        doc.text('Pearland, TX 77584', 14, 30);
        doc.text('Email: samer@samerchoucairconsulting.com', 14, 36);

        const tableColumn = ["Package Name", "Payment Date", "Transaction ID", "Payment Method", "Amount"];
        const tableRows = [[
            order.package.name,
            formatDate(order.created_at),
            order.payment_intent_id,
            order.payment_method,
            formatAmount(order.amount)
        ]];

        autoTable(doc, {
            startY: 60,
            head: [tableColumn],
            body: tableRows,
            styles: { fontSize: 8, halign: 'center', textColor: [0, 0, 0] },
            headStyles: { fillColor: [255, 255, 255], textColor: [0, 0, 0] }
        });

        const finalY = doc.lastAutoTable?.finalY || 60;
        doc.setFontSize(14);
        doc.text(`Total: ${formatAmount(order.amount)}`, pageWidth - 14, finalY + 10, { align: 'right' });
        doc.save(`Invoice_${order.id}.pdf`);
    };

    return (
        <div className='dashboar_page-content'>
            {loading ? (
                <Skeleton height={400} count={1} />
            ) : order ? (
                <div className='booking_invoice_wrpr'>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                        <div className='booking_invoice_left_wrpr'>
                            <h3>Samer Choucair Consulting</h3>
                            <p><strong>Address:</strong> Pearland, TX 77584</p>
                            <p><strong>Email:</strong> samer@samerchoucairconsulting.com</p>
                        </div>
                        <div className='booking_invoice_right_wrpr'>
                            <h3>Subscription Invoice</h3>
                            <p><strong>Invoice</strong> #{order.id}</p>
                            <p><strong>Invoice Date:</strong> {formatDate(order.created_at)}</p>
                            <p><strong>Status:</strong>{order.payment_status}</p>
                        </div>
                    </div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f0f0f0' }}>
                                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Package Name</th>
                                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Payment Date</th>
                                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Transaction ID</th>
                                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Payment Method</th>
                                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{order.package.name}</td>
                                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{formatDate(order.created_at)}</td>
                                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{order.payment_intent_id}</td>
                                <td style={{ border: '1px solid #ccc', padding: '8px', }}>{order.payment_method}</td>
                                <td style={{ border: '1px solid #ccc', padding: '8px', }}>{formatAmount(order.amount)}</td>
                            </tr>
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan="4" style={{ borderTop: '1px solid #ccc', padding: '8px', fontWeight: 'bold' }}>Total</td>
                                <td style={{ borderTop: '1px solid #ccc', padding: '8px', fontWeight: 'bold', textAlign: 'right' }}>{formatAmount(order.amount)}</td>
                            </tr>
                        </tfoot>
                    </table>
                    <button onClick={downloadInvoice} className='download_btn'>
                        Download Invoice
                    </button>
                </div>
            ) : (
                <p>Subscription detail not found.</p>
            )}
        </div>
    );
};

export default OrderDetail;
