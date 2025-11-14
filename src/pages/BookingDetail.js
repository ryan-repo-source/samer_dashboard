import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import { useParams } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const BookingDetail = () => {
    const { id } = useParams();
    const [bookingDetail, setBookingDetail] = useState(null);
    const [loading, setLoading] = useState(true);

    const getBookingDetail = async () => {
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}get-booking-detail`, {
                booking_id: parseInt(id)
            });
            setBookingDetail(res.data.booking || null);
        } catch (error) {
            console.error('Error fetching booking detail:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getBookingDetail();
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
        if (!bookingDetail) return;

        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();

        doc.setFontSize(20);
        doc.text('Booking Invoice', pageWidth - 14, 22, { align: 'right' });
        doc.setFontSize(12);
        doc.text(`Invoice #${bookingDetail.id}`, pageWidth - 14, 30, { align: 'right' });
        doc.text(`Invoice Date: ${formatDate(bookingDetail.created_at)}`, pageWidth - 14, 36, { align: 'right' });
        doc.text(`Status: ${bookingDetail.status}`, pageWidth - 14, 42, { align: 'right' });

        doc.setFontSize(20);
        doc.text('Samer Choucair Consulting', 14, 22);
        doc.setFontSize(12);
        doc.text('Pearland, TX 77584', 14, 30);
        doc.text('Email: samer@samerchoucairconsulting.com', 14, 36);

        const tableColumn = ["Description", "Booking Date", "Time", "Amount"];
        const tableRows = [[
            "Booking Payment",
            formatDate(bookingDetail.booking_date),
            bookingDetail.booking_slot,
            formatAmount(bookingDetail.amount)
        ]];

        autoTable(doc, {
            startY: 60,
            head: [tableColumn],
            body: tableRows,
            styles: { fontSize: 12, halign: 'center', textColor: [0, 0, 0] },
            headStyles: { fillColor: [255, 255, 255], textColor: [0, 0, 0] }
        });

        const finalY = doc.lastAutoTable?.finalY || 60;
        doc.setFontSize(14);
        doc.text(`Total: ${formatAmount(bookingDetail.amount)}`, pageWidth - 14, finalY + 10, { align: 'right' });
        doc.save(`Invoice_${bookingDetail.id}.pdf`);
    };

    return (
        <div className='dashboar_page-content'>
            {loading ? (
                <Skeleton height={400} count={1} />
            ) : bookingDetail ? (
                <div className='booking_invoice_wrpr'>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                        <div className='booking_invoice_left_wrpr'>
                            <h3>Samer Choucair Consulting</h3>
                            <p><strong>Address:</strong> Pearland, TX 77584</p>
                            <p><strong>Email:</strong> samer@samerchoucairconsulting.com</p>
                        </div>
                        <div className='booking_invoice_right_wrpr'>
                            <h3>Booking Invoice</h3>
                            <p><strong>Invoice</strong> #{bookingDetail.id}</p>
                            <p><strong>Invoice Date:</strong> {formatDate(bookingDetail.created_at)}</p>
                            <p><strong>Status:</strong> {bookingDetail.status}</p>
                        </div>
                    </div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f0f0f0' }}>
                                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Description</th>
                                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Booking Date</th>
                                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Time</th>
                                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ border: '1px solid #ccc', padding: '8px' }}>Booking Payment</td>
                                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{formatDate(bookingDetail.booking_date)}</td>
                                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{new Date(`1970-01-01T${bookingDetail.booking_slot}`).toLocaleTimeString('en-US', {
                                    hour: 'numeric',
                                    minute: '2-digit'
                                })}</td>
                                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{formatAmount(bookingDetail.amount)}</td>
                            </tr>
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan="3" style={{ borderTop: '1px solid #ccc', padding: '8px', fontWeight: 'bold' }}>Total</td>
                                <td style={{ borderTop: '1px solid #ccc', padding: '8px', fontWeight: 'bold', textAlign: 'right' }}>{formatAmount(bookingDetail.amount)}</td>
                            </tr>
                        </tfoot>
                    </table>
                    <button onClick={downloadInvoice} className='download_btn'>
                        Download Invoice
                    </button>
                </div>
            ) : (
                <p>Booking detail not found.</p>
            )}
        </div>
    );
};

export default BookingDetail;
