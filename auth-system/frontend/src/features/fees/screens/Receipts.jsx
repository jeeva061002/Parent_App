import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Download, FileText } from 'lucide-react';
import { fetchReceipts } from '../store/feesSlice';

export default function Receipts({ onBack }) {
  const dispatch = useDispatch();
  const { receipts } = useSelector((state) => state.fees);

  useEffect(() => {
    dispatch(fetchReceipts(1));
  }, [dispatch]);

  return (
    <div className="fees-container">
      <div className="fees-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Fee Receipts</h2>
      </div>
      <div className="fees-list-container">
        {receipts.map((item) => (
          <div key={item.receipt_number} className="fee-item-card">
            <div className="fee-item-left">
              <div className="fee-item-icon bg-blue"><FileText size={20} /></div>
              <div className="fee-item-info">
                <h4>{item.receipt_number}</h4>
                <p>Paid on: {new Date(item.payment_date).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="fee-item-right" style={{alignItems: 'flex-end', justifyContent: 'center'}}>
              <div className="fee-item-amount">₹{item.amount.toLocaleString()}</div>
              <button onClick={() => window.open(item.receipt_url, '_blank')} style={{background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', fontWeight: '600', marginTop: '4px'}}>
                <Download size={16} /> PDF
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
