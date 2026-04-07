import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { demoGoals, demoScoreHistory, demoWeeklyActivity, demoBreakdown, demoTasks } from '../data/demoData';

const recentTasks = demoTasks.slice(0, 6);

function ProgressRing({ percent, size = 80, stroke = 8, color = '#3B82F6' }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <svg width={size} height={size}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#F3F4F6" strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round" transform={`rotate(-90 ${size/2} ${size/2})`} style={{ transition: 'stroke-dashoffset 0.6s ease' }} />
      <text x={size/2} y={size/2 + 5} textAnchor="middle" fontSize="15" fontWeight="600" fill="#1F2937">{percent}%</text>
    </svg>
  );
}

export default function Dashboard() {
  const totalTasks = demoTasks.length;
  const completedTasks = demoTasks.filter(t => t.is_completed).length;
  const activeGoals = demoGoals.filter(g => g.status === 'active').length;
  const completedGoals = demoGoals.filter(g => g.status === 'completed').length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-bold text-gray-800">Welcome back, Gurunisha 👋</h2>
        <p className="text-gray-500 mt-1">Here's your learning progress overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Goals', value: activeGoals, sub: `${completedGoals} completed`, icon: '🎯', color: 'bg-blue-50 text-blue-700' },
          { label: 'Tasks Done', value: `${completedTasks}/${totalTasks}`, sub: `${Math.round(completedTasks/totalTasks*100)}% completion`, icon: '✅', color: 'bg-green-50 text-green-700' },
          { label: 'Reflections', value: 5, sub: 'Avg sentiment 68%', icon: '✍️', color: 'bg-purple-50 text-purple-700' },
          { label: 'Consistency', value: '83%', sub: 'latest score', icon: '📊', color: 'bg-cyan-50 text-cyan-700' },
        ].map(s => (
          <div key={s.label} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{s.label}</p>
                <p className="text-3xl font-heading font-semibold text-gray-800">{s.value}</p>
                <p className="text-xs text-gray-400 mt-1">{s.sub}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center text-xl`}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="font-heading font-semibold text-gray-700 mb-4">Goal Progress</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {demoGoals.map(g => (
            <div key={g.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
              <ProgressRing
                percent={g.progress}
                color={g.progress === 100 ? '#10B981' : g.progress >= 60 ? '#3B82F6' : '#F59E0B'}
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 text-sm truncate">{g.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{g.tasks.completed}/{g.tasks.total} tasks done</p>
                <div className="h-1.5 bg-gray-200 rounded-full mt-2">
                  <div className="h-1.5 rounded-full transition-all"
                    style={{ width: `${g.progress}%`, backgroundColor: g.progress === 100 ? '#10B981' : g.progress >= 60 ? '#3B82F6' : '#F59E0B' }} />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-400">Due {new Date(g.target_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${g.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>{g.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-heading font-semibold text-gray-700 mb-4">Consistency Score History</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={demoScoreHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <Tooltip formatter={v => [`${v}%`, 'Score']} contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Line type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 3, fill: '#3B82F6' }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-heading font-semibold text-gray-700 mb-4">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={demoWeeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Bar dataKey="tasks" fill="#3B82F6" radius={[4,4,0,0]} name="Tasks" />
              <Bar dataKey="hours" fill="#10B981" radius={[4,4,0,0]} name="Hours" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="font-heading font-semibold text-gray-700 mb-4">Score Breakdown</h3>
        <div className="space-y-3">
          {[
            { label: 'Task Completion', weight: '40%', val: demoBreakdown.taskCompletionRate, color: '#3B82F6' },
            { label: 'Sentiment Score', weight: '20%', val: demoBreakdown.sentimentAvg, color: '#22D3EE' },
            { label: 'Progress Frequency', weight: '20%', val: demoBreakdown.progressFrequency, color: '#10B981' },
            { label: 'Deadline Adherence', weight: '20%', val: demoBreakdown.deadlineAdherence, color: '#F59E0B' },
          ].map(item => (
            <div key={item.label}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">{item.label} <span className="text-gray-400 text-xs">({item.weight})</span></span>
                <span className="font-medium text-gray-800">{Math.round(item.val * 100)}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full">
                <div className="h-2 rounded-full transition-all duration-700" style={{ width: `${item.val * 100}%`, backgroundColor: item.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="font-heading font-semibold text-gray-700 mb-4">Recent Tasks</h3>
        <div className="space-y-2">
          {recentTasks.map(t => (
            <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${t.is_completed ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                {t.is_completed && <span className="text-white text-xs">✓</span>}
              </div>
              <span className={`flex-1 text-sm ${t.is_completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>{t.title}</span>
              <span className="text-xs text-gray-400">{new Date(t.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
