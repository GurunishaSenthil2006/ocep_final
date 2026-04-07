import { useEffect, useState } from 'react';
import { goalService } from '../services/goalService';
import { analyticsService } from '../services/analyticsService';
import { reflectionService } from '../services/reflectionService';
import Spinner from '../components/Spinner';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsService.getDashboard().then(r => setData(r.data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner /></div>;

  const latest = data?.scoreHistory?.[data.scoreHistory.length - 1];
  const radarData = latest ? [
    { subject: 'Task Completion', value: Math.round((latest.task_completion_rate || 0) * 100) },
    { subject: 'Sentiment', value: Math.round((latest.sentiment_avg || 0.5) * 100) },
    { subject: 'Frequency', value: Math.round((latest.progress_frequency || 0) * 100) },
    { subject: 'Deadlines', value: Math.round((latest.deadline_adherence || 0) * 100) },
  ] : [];

  const barData = data?.scoreHistory?.slice(-10).map(s => ({
    date: new Date(s.calculated_on).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    score: parseFloat((s.total_score * 100).toFixed(1))
  })) || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-bold text-gray-800">Analytics</h2>
        <p className="text-gray-500 text-sm mt-0.5">Your learning consistency breakdown</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Goals', value: data?.totalGoals || 0, icon: '🎯', color: 'blue' },
          { label: 'Tasks Completed', value: `${data?.completedTasks || 0}/${data?.totalTasks || 0}`, icon: '✅', color: 'green' },
          { label: 'Burnout Alerts', value: data?.burnoutCount || 0, icon: '⚠️', color: 'red' },
          { label: 'Overall Score', value: `${((data?.latestConsistencyScore || 0) * 100).toFixed(0)}%`, icon: '📊', color: 'cyan' },
        ].map((s, i) => (
          <div key={i} className="card text-center hover:shadow-md transition-shadow">
            <div className="text-3xl mb-1">{s.icon}</div>
            <div className="text-2xl font-heading font-bold text-gray-800">{s.value}</div>
            <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {radarData.length > 0 && (
          <div className="card">
            <h3 className="font-heading font-semibold text-gray-700 mb-4">Score Dimensions</h3>
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#6b7280' }} />
                <Radar name="Score" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.25} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        )}

        {barData.length > 0 && (
          <div className="card">
            <h3 className="font-heading font-semibold text-gray-700 mb-4">Score History</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9ca3af' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#9ca3af' }} />
                <Tooltip formatter={(v) => [`${v}%`, 'Score']} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="score" fill="#3B82F6" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="card">
        <h3 className="font-heading font-semibold text-gray-700 mb-4">Consistency Score Formula</h3>
        <div className="bg-blue-50 rounded-xl p-4 font-mono text-sm text-blue-800">
          Score = (0.4 × Task Completion) + (0.2 × Sentiment Avg) + (0.2 × Progress Frequency) + (0.2 × Deadline Adherence)
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { metric: 'Task Completion', weight: '40%', desc: 'Completed tasks / total tasks', val: latest?.task_completion_rate },
            { metric: 'Sentiment Avg', weight: '20%', desc: 'Average reflection sentiment', val: latest?.sentiment_avg },
            { metric: 'Progress Frequency', weight: '20%', desc: 'Active reflection days / week', val: latest?.progress_frequency },
            { metric: 'Deadline Adherence', weight: '20%', desc: 'On-time task completions', val: latest?.deadline_adherence },
          ].map((m, i) => (
            <div key={i} className="border border-gray-100 rounded-xl p-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium text-blue-600">{m.weight}</span>
                <span className="text-sm font-bold text-gray-800">{m.val !== undefined ? `${((m.val||0)*100).toFixed(0)}%` : '—'}</span>
              </div>
              <p className="text-xs font-medium text-gray-700">{m.metric}</p>
              <p className="text-xs text-gray-400 mt-0.5">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
