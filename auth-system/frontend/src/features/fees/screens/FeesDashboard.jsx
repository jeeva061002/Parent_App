import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, CreditCard, Clock, FileText, IndianRupee, AlertTriangle, ChevronRight } from 'lucide-react';
import { fetchFeeSummary } from '../store/feesSlice';
import '../components/Fees.css';
import '../../attendance/components/Attendance.css'; // For menu-list styles

export default function FeesDashboard({ onBack, onNavigate }) {
  const dispatch = useDispatch();
  const { summary } = useSelector((state) => state.fees);

  useEffect(() => {
    dispatch(fetchFeeSummary(1));
  }, [dispatch]);

  return (
    <div className="fees-container">
      <div className="fees-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Fees Overview</h2>
      </div>

      <div className="fees-summary-card">
        <div className="fees-summary-title">Total Outstanding</div>
        <div className="fees-summary-amount">
          ₹{summary?.pendingAmount?.toLocaleString() || '0'}
        </div>
        <div className="fees-summary-stats">
          <div className="fees-stat-box">
            <span className="fees-stat-label">Paid Amount</span>
            <span className="fees-stat-value">₹{summary?.paidAmount?.toLocaleString() || '0'}</span>
          </div>
          <div className="fees-stat-box" style={{textAlign: 'right'}}>
            <span className="fees-stat-label">Next Due Date</span>
            <span className="fees-stat-value">
              {summary?.nextDueDate ? new Date(summary.nextDueDate).toLocaleDateString() : 'N/A'}
            </span>
          </div>
        </div>
      </div>

      <div className="menu-list-container">
        
        {/* Group 1: Fees Management */}
        <div className="menu-list-group">
          <div className="menu-group-title">Fees Management</div>
          
          <button className="menu-list-item" onClick={() => onNavigate('fee-breakdown')}>
            <div className="menu-item-icon bg-blue"><FileText size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Fee Breakdown</span>
              <span className="menu-item-desc">View category-wise structure</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>
          
          <button className="menu-list-item" onClick={() => onNavigate('upcoming-dues')}>
            <div className="menu-item-icon bg-orange"><Clock size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Upcoming Dues</span>
              <span className="menu-item-desc">Track impending deadlines</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>

          <button className="menu-list-item" onClick={() => onNavigate('pay-fees')}>
            <div className="menu-item-icon bg-green"><CreditCard size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Pay Fees</span>
              <span className="menu-item-desc">Secure online payment</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>
        </div>

        {/* Group 2: History & Receipts */}
        <div className="menu-list-group">
          <div className="menu-group-title">History & Records</div>
          
          <button className="menu-list-item" onClick={() => onNavigate('payment-history')}>
            <div className="menu-item-icon bg-purple"><IndianRupee size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Payment History</span>
              <span className="menu-item-desc">Past transactions</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>

          <button className="menu-list-item" onClick={() => onNavigate('receipts')}>
            <div className="menu-item-icon bg-teal"><FileText size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Receipts</span>
              <span className="menu-item-desc">Download PDF receipts</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>

          <button className="menu-list-item" onClick={() => onNavigate('fines')}>
            <div className="menu-item-icon bg-red"><AlertTriangle size={20} /></div>
            <div className="menu-item-content">
              <span className="menu-item-title">Fine Details</span>
              <span className="menu-item-desc">Late payment penalties</span>
            </div>
            <ChevronRight size={20} className="menu-item-arrow" />
          </button>
        </div>

      </div>
    </div>
  );
}
