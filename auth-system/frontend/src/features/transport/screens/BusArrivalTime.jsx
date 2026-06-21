import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import { fetchLiveLocation, fetchRouteDetails } from '../store/transportSlice';

export default function BusArrivalTime({ onBack }) {
  const dispatch = useDispatch();
  const { liveLocation, routeDetails } = useSelector((state) => state.transport);

  useEffect(() => {
    dispatch(fetchLiveLocation(1));
    if (!routeDetails) dispatch(fetchRouteDetails(1));
  }, [dispatch, routeDetails]);

  return (
    <div className="transport-container">
      <div className="transport-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Bus Arrival Time</h2>
      </div>

      <div style={{background: 'linear-gradient(135deg, #7c3aed, #4f46e5)', borderRadius: '20px', padding: '24px', color: 'white', marginBottom: '24px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '16px'}}>
          <div>
            <div style={{fontSize: '13px', opacity: 0.8, marginBottom: '4px'}}>Next Stop</div>
            <div style={{fontSize: '18px', fontWeight: '600'}}>{liveLocation?.next_stop || 'Nungambakkam'}</div>
          </div>
          <div style={{textAlign: 'right'}}>
            <div style={{fontSize: '13px', opacity: 0.8, marginBottom: '4px'}}>ETA</div>
            <div style={{fontSize: '24px', fontWeight: '700'}}>{liveLocation?.eta_mins || '10'} mins</div>
          </div>
        </div>
        <div style={{fontSize: '13px', opacity: 0.9}}>
          Approximately 10 mins to arrival
        </div>
      </div>

      <div style={{backgroundColor: 'white', padding: '16px', borderRadius: '16px'}}>
        <h3 style={{fontSize: '14px', marginBottom: '16px', color: '#111827'}}>All Stops</h3>
        <div className="fees-list-container">
          {routeDetails?.stops.map((stop, index) => {
            const isReached = stop.is_reached;
            const isNext = !isReached && (index === 0 || routeDetails.stops[index-1].is_reached);

            return (
              <div key={index} style={{display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: index !== routeDetails.stops.length - 1 ? '1px solid #f3f4f6' : 'none'}}>
                <span style={{color: isReached ? '#9ca3af' : (isNext ? '#4f46e5' : '#4b5563'), fontWeight: isNext ? '600' : '400'}}>
                  {stop.stop_name}
                </span>
                <span style={{color: isReached ? '#10b981' : '#6b7280', fontSize: '13px'}}>
                  {isReached ? 'Reached' : stop.arrival_time}
                </span>
              </div>
            );
          })}
        </div>
        <p style={{fontSize: '11px', color: '#9ca3af', textAlign: 'center', marginTop: '16px'}}>
          * Timings may vary due to traffic
        </p>
      </div>
    </div>
  );
}
