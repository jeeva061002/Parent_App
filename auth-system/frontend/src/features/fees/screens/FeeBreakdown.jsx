import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import { fetchFeeBreakdown } from '../store/feesSlice';

export default function FeeBreakdown({ onBack }) {
  const dispatch = useDispatch();
  const { breakdown } = useSelector((state) => state.fees);

  useEffect(() => {
    dispatch(fetchFeeBreakdown(1));
  }, [dispatch]);

  const getBadgeClass = (status) => {
    return status?.toLowerCase() || 'pending';
  };

  return (
    <div className="fees-container">
      <div className="fees-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Fee Breakdown</h2>
      </div>
      <div className="fees-list-container">
        {breakdown.map((item) => (
          <div key={item.fee_id} className="fee-item-card">
            <div className="fee-item-left">
              <div className="fee-item-info">
                <h4>{item.category}</h4>
              </div>
            </div>
            <div className="fee-item-right">
              <div className="fee-item-amount">₹{item.amount.toLocaleString()}</div>
              <span className={`status-badge ${getBadgeClass(item.status)}`}>{item.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
