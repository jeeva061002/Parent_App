import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Download } from 'lucide-react';
import { fetchPaymentHistory } from '../store/feesSlice';

export default function PaymentHistory({ onBack }) {
  const dispatch = useDispatch();
  const { history } = useSelector((state) => state.fees);

  useEffect(() => {
    dispatch(fetchPaymentHistory(1));
  }, [dispatch]);

  const getBadgeClass = (status) => {
    return status?.toLowerCase() === 'success' ? 'paid' : status?.toLowerCase() === 'failed' ? 'overdue' : 'pending';
  };

  return (
    <div className="fees-container">
      <div className="fees-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Payment History</h2>
      </div>
      <div className="fees-list-container">
        {history.map((item) => (
          <div key={item.payment_id} className="fee-item-card">
            <div className="fee-item-left">
              <div className="fee-item-info">
                <h4>{new Date(item.date).toLocaleDateString()}</h4>
                <p>TXN: {item.transaction_id}</p>
                <p>{item.payment_method}</p>
              </div>
            </div>
            <div className="fee-item-right">
              <div className="fee-item-amount">₹{item.amount.toLocaleString()}</div>
              <span className={`status-badge ${getBadgeClass(item.status)}`} style={{marginBottom: '8px'}}>{item.status}</span>
              {item.receipt_url && (
                <button className="download-btn" onClick={() => window.open(item.receipt_url, '_blank')} style={{background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: '600'}}>
                  <Download size={14} /> Receipt
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
