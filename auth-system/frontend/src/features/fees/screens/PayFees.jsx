import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, CheckCircle, Lock } from 'lucide-react';
import { fetchUpcomingDues, verifyPayment } from '../store/feesSlice';

export default function PayFees({ onBack }) {
  const dispatch = useDispatch();
  const { upcoming, loading } = useSelector((state) => state.fees);
  const [selectedFee, setSelectedFee] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    dispatch(fetchUpcomingDues(1));
  }, [dispatch]);

  const handlePayment = async () => {
    if (!selectedFee) return;
    
    // Simulate Razorpay checkout
    setTimeout(async () => {
      try {
        await dispatch(verifyPayment({
          studentId: 1,
          feeId: selectedFee.fee_id,
          rzpPaymentId: "pay_" + Math.random().toString(36).substring(7),
          rzpOrderId: "order_" + Math.random().toString(36).substring(7),
          signature: "mock_signature"
        })).unwrap();
        setPaymentSuccess(true);
      } catch (err) {
        alert(err || "Payment failed");
      }
    }, 1500);
  };

  if (paymentSuccess) {
    return (
      <div className="fees-container" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh'}}>
        <CheckCircle size={80} color="#10b981" style={{marginBottom: '24px'}} />
        <h2 style={{color: '#111827', marginBottom: '8px'}}>Payment Successful!</h2>
        <p style={{color: '#6b7280', marginBottom: '32px', textAlign: 'center'}}>Your receipt has been generated and sent to your email.</p>
        <button className="primary-btn" onClick={onBack}>Return to Fees Dashboard</button>
      </div>
    );
  }

  return (
    <div className="fees-container">
      <div className="fees-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Secure Payment</h2>
      </div>

      <div style={{marginBottom: '24px'}}>
        <h3 style={{fontSize: '14px', color: '#6b7280', marginBottom: '12px'}}>Select Dues to Pay</h3>
        <div className="fees-list-container">
          {upcoming.map((item) => (
            <div 
              key={item.fee_id} 
              className="fee-item-card" 
              style={{
                cursor: 'pointer', 
                border: selectedFee?.fee_id === item.fee_id ? '2px solid #3b82f6' : '2px solid transparent'
              }}
              onClick={() => setSelectedFee(item)}
            >
              <div className="fee-item-left">
                <div className="fee-item-info">
                  <h4>{item.category}</h4>
                  <p>Due: {new Date(item.due_date).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="fee-item-amount">₹{item.amount.toLocaleString()}</div>
            </div>
          ))}
          {upcoming.length === 0 && (
            <p style={{textAlign: 'center', color: '#6b7280', padding: '20px'}}>No pending fees to pay.</p>
          )}
        </div>
      </div>

      {selectedFee && (
        <div className="razorpay-mock-modal">
          <div className="rzp-logo">
            <Lock size={20} color="#3b82f6" />
            Razorpay Secure Checkout
          </div>
          <div style={{fontSize: '32px', fontWeight: '700', color: '#111827', marginBottom: '24px'}}>
            ₹{selectedFee.amount.toLocaleString()}
          </div>
          <button 
            className="primary-btn" 
            onClick={handlePayment} 
            disabled={loading.payment}
          >
            {loading.payment ? 'Processing...' : 'Pay Now'}
          </button>
        </div>
      )}
    </div>
  );
}
