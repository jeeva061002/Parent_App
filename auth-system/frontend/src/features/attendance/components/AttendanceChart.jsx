import React from 'react';

export function AttendanceTrendChart() {
  const data = [75, 80, 92, 85, 92];
  const points = data.map((val, idx) => {
    const x = 30 + idx * 52;
    const y = 95 - (val / 100) * 75;
    return { x, y, val };
  });

  const linePath = points.reduce((acc, p, i) => {
    return acc + (i === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`);
  }, '');

  const fillPath = linePath + ` L ${points[points.length-1].x} 95 L ${points[0].x} 95 Z`;

  return (
    <div className="chart-container">
      <div className="chart-title">Attendance Trend</div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <svg width="250" height="120" viewBox="0 0 250 120">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1="20" y1="20" x2="240" y2="20" stroke="#f3f4f6" strokeWidth="1" />
          <line x1="20" y1="57" x2="240" y2="57" stroke="#f3f4f6" strokeWidth="1" />
          <line x1="20" y1="95" x2="240" y2="95" stroke="#e5e7eb" strokeWidth="1" />

          {/* Y Axis Labels */}
          <text x="2" y="23" fill="#9ca3af" fontSize="8" fontWeight="600">100%</text>
          <text x="2" y="60" fill="#9ca3af" fontSize="8" fontWeight="600">50%</text>
          <text x="2" y="98" fill="#9ca3af" fontSize="8" fontWeight="600">0%</text>

          {/* Gradient fill */}
          <path d={fillPath} fill="url(#chartGradient)" />

          {/* Trend line */}
          <path d={linePath} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Data points */}
          {points.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="3.5" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
              <text x={p.x} y={p.y - 7} textAnchor="middle" fill="#374151" fontSize="8" fontWeight="700">
                {p.val}%
              </text>
            </g>
          ))}

          {/* X Axis Labels */}
          {points.map((p, i) => (
            <text key={i} x={p.x} y="112" textAnchor="middle" fill="#9ca3af" fontSize="8" fontWeight="600">
              Week {i + 1}
            </text>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function AttendanceStatusRing({ stats }) {
  const { present_days, absent_days, leave_days, late_days } = stats;
  const total = present_days + absent_days + leave_days + late_days;

  if (total === 0) return null;

  const data = [
    { value: present_days, color: '#10b981', label: 'Present' },
    { value: absent_days, color: '#ef4444', label: 'Absent' },
    { value: leave_days, color: '#3b82f6', label: 'Leave' },
    { value: late_days, color: '#f59e0b', label: 'Late' },
  ].filter(d => d.value > 0);

  const radius = 28;
  const strokeWidth = 9;
  const circumference = 2 * Math.PI * radius;

  let currentOffset = 0;

  return (
    <div className="chart-container">
      <div className="chart-title">Attendance by Status</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
        <svg width="90" height="90" viewBox="0 0 90 90">
          <circle cx="45" cy="45" r={radius} fill="transparent" stroke="#f3f4f6" strokeWidth={strokeWidth} />
          {data.map((item, idx) => {
            const percentage = item.value / total;
            const strokeLength = percentage * circumference;
            const strokeOffset = circumference - strokeLength + currentOffset;
            currentOffset -= strokeLength;

            return (
              <circle
                key={idx}
                cx="45"
                cy="45"
                r={radius}
                fill="transparent"
                stroke={item.color}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                transform="rotate(-90 45 45)"
                strokeLinecap="round"
              />
            );
          })}
        </svg>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {data.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: '500' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color }}></span>
              <span style={{ color: '#4b5563' }}>{item.label}</span>
              <span style={{ color: '#1f2937', fontWeight: '700' }}>
                {Math.round((item.value / total) * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
