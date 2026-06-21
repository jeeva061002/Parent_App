import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { fetchUpcomingDues } from '../store/feesSlice';

export default function UpcomingDues({ onBack }) {
  const dispatch = useDispatch();
  const { upcoming } = useSelector((state) => state.fees);

  useEffect(() => {
    dispatch(fetchUpcomingDues(1));
  }, [dispatch]);

  return (
    <div className="fees-container">
      <div className="fees-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Upcoming Dues</h2>
      </div>
      <div className="fees-list-container">
        {upcoming.map((item) => (
          <div key={item.fee_id} className="fee-item-card" style={item.days_remaining < 0 ? { borderLeft: '4px solid #ef4444' } : {}}>
            <div className="fee-item-left">
              <div className="fee-item-info">
                <h4>{item.category}</h4>
                <p style={{ color: item.days_remaining < 0 ? '#ef4444' : '#6b7280', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {item.days_remaining < 0 && <AlertCircle size={14} />}
                  Due: {new Date(item.due_date).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="fee-item-right">
              <div className="fee-item-amount">₹{item.amount.toLocaleString()}</div>
              <span className={`status-badge ${item.days_remaining < 0 ? 'overdue' : 'pending'}`}>
                {item.days_remaining < 0 ? `${Math.abs(item.days_remaining)} days overdue` : `${item.days_remaining} days left`}
              </span>
            </div>
          </div>
        ))}
        {upcoming.length === 0 && (
          <div style={{textAlign: 'center', padding: '40px', color: '#6b7280'}}>
            <p>No upcoming dues. You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
}
