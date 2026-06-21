import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import './Academic.css';

const PerformanceGraph = ({ onBack, onNavigate }) => {
  const { rankHistory, marks } = useSelector((state) => state.academic);
  const [chartType, setChartType] = useState('line');

  // Format data for Line/Bar chart (Term wise percentage)
  const chartData = rankHistory.map(rank => ({
    name: rank.exam_name,
    percentage: rank.percentage
  })).reverse(); // Reverse to show chronological order

  // Format data for Pie chart (Subject average across all exams)
  const subjectAverages = {};
  const subjectCounts = {};
  marks.forEach(m => {
    if (!subjectAverages[m.subject_name]) {
      subjectAverages[m.subject_name] = 0;
      subjectCounts[m.subject_name] = 0;
    }
    subjectAverages[m.subject_name] += m.obtained_marks;
    subjectCounts[m.subject_name] += 1;
  });

  const pieData = Object.keys(subjectAverages).map(subject => ({
    name: subject,
    value: parseFloat((subjectAverages[subject] / subjectCounts[subject]).toFixed(1))
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="academic-container">
      <div className="academic-header">
        <button className="back-button" onClick={() => onBack()}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Performance Analytics</h1>
        </div>
      </div>

      <div className="tabs-container">
        <button className={`tab-button ${chartType === 'line' ? 'active' : ''}`} onClick={() => setChartType('line')}>Trend Analysis</button>
        <button className={`tab-button ${chartType === 'bar' ? 'active' : ''}`} onClick={() => setChartType('bar')}>Exam Comparison</button>
        <button className={`tab-button ${chartType === 'pie' ? 'active' : ''}`} onClick={() => setChartType('pie')}>Subject Distribution</button>
      </div>

      <div className="chart-container">
        <h3 className="chart-title">
          {chartType === 'line' && 'Overall Percentage Trend'}
          {chartType === 'bar' && 'Term-by-Term Score Comparison'}
          {chartType === 'pie' && 'Average Marks by Subject'}
        </h3>
        
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' && (
            <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
              <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
              <Line type="monotone" dataKey="percentage" stroke="#3b82f6" strokeWidth={3} dot={{r: 6, fill: '#3b82f6', stroke: 'white', strokeWidth: 2}} activeDot={{r: 8}} />
            </LineChart>
          )}

          {chartType === 'bar' && (
            <BarChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }} barSize={40}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
              <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="percentage" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}

          {chartType === 'pie' && (
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                label={({name, value}) => `${name} (${value})`}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceGraph;
