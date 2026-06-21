import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { fetchFines } from '../store/feesSlice';

export default function Fines({ onBack }) {
  const dispatch = useDispatch();
  const { fines } = useSelector((state) => state.fees);

  useEffect(() => {
    dispatch(fetchFines(1));
  }, [dispatch]);

  return (
    <div className="fees-container">
      <div className="fees-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Late Fee Details</h2>
      </div>
      <div className="fees-list-container">
        {fines.map((item, index) => (
          <div key={index} className="fee-item-card">
            <div className="fee-item-left">
              <div className="fee-item-icon bg-red"><AlertTriangle size={20} /></div>
              <div className="fee-item-info">
                <h4>{item.reason}</h4>
                <p>Added: {new Date(item.date).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="fee-item-right" style={{justifyContent: 'center'}}>
              <div className="fee-item-amount" style={{color: '#dc2626'}}>+₹{item.late_fee.toLocaleString()}</div>
            </div>
          </div>
        ))}
        {fines.length === 0 && (
          <div style={{textAlign: 'center', padding: '40px', color: '#6b7280'}}>
            <p>Great! No late fees applied to your account.</p>
          </div>
        )}
      </div>
    </div>
  );
}
