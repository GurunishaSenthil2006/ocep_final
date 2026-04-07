import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { analyticsService } from '../services/analyticsService';
import StatCard from '../components/StatCard';
import Spinner from '../components/Spinner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsService.getDashboard()
      .then(r => setData(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner /></div>;

  const scoreHistory = data?.scoreHistory?.map(s => ({
    date: new Date(s.calculated_on).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    score: parseFloat((s.total_score * 100).toFixed(1))
  })) || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-bold text-gray-800">Welcome back, {user?.name} 👋</h2>
        <p className="text-gray-500 mt-1">Here's your consistency overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Goals" value={data?.totalGoals || 0} sub={`${data?.completedGoals || 0} completed`} icon="🎯" color="blue" />
        <StatCard label="Tasks Done" value={`${data?.completedTasks || 0}/${data?.totalTasks || 0}`} sub="total tasks" icon="✅" color="green" />
        <StatCard label="Reflections" value={data?.reflectionCount || 0} sub={`Avg sentiment ${((data?.avgSentiment || 0.5) * 100).toFixed(0)}%`} icon="✍️" color="purple" />
        <StatCard label="Consistency Score" value={`${((data?.latestConsistencyScore || 0) * 100).toFixed(0)}%`} sub="latest score" icon="📊" color="cyan" />
      </div>

      {data?.burnoutCount > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <span className="text-2xl">⚠️</span>
          <div>
            <p className="font-medium text-red-700">Burnout Risk Detected</p>
            <p className="text-red-600 text-sm mt-0.5">{data.burnoutCount} reflection(s) flagged. Consider adjusting your study schedule.</p>
          </div>
        </div>
      )}

      {scoreHistory.length > 0 && (
        <div className="card">
          <h3 className="font-heading font-semibold text-gray-700 mb-4">Consistency Score History</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={scoreHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <Tooltip formatter={(v) => [`${v}%`, 'Score']} contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Line type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 3, fill: '#3B82F6' }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="card">
        <h3 className="font-heading font-semibold text-gray-700 mb-3">Score Breakdown</h3>
        <div className="space-y-3">
          {[
            { label: 'Task Completion (40%)', key: 'taskCompletionRate', color: '#3B82F6' },
            { label: 'Sentiment Score (20%)', key: 'sentimentAvg', color: '#22D3EE' },
            { label: 'Progress Frequency (20%)', key: 'progressFrequency', color: '#10B981' },
            { label: 'Deadline Adherence (20%)', key: 'deadlineAdherence', color: '#F59E0B' },
          ].map(item => {
            const latest = data?.scoreHistory?.[data.scoreHistory.length - 1];
            const val = latest ? (latest[item.key] || 0) * 100 : 0;
            return (
              <div key={item.key}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{item.label}</span>
                  <span className="font-medium text-gray-800">{val.toFixed(0)}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full">
                  <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${val}%`, backgroundColor: item.color }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
