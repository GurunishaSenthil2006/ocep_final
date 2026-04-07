import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { demoGoals, demoScoreHistory, demoWeeklyActivity, demoBreakdown, demoReflections } from '../data/demoData';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

const sentimentData = [
  { name: 'Positive', value: 3, color: '#10B981' },
  { name: 'Neutral', value: 1, color: '#F59E0B' },
  { name: 'Negative', value: 1, color: '#EF4444' },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-bold text-gray-800">Analytics</h2>
        <p className="text-gray-500 text-sm mt-0.5">Detailed insights into your learning journey</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Overall Progress', value: '65%', trend: '+12% this month', icon: '📈', bg: 'bg-blue-50', text: 'text-blue-700' },
          { label: 'Avg Consistency', value: '68%', trend: 'across all goals', icon: '🎯', bg: 'bg-green-50', text: 'text-green-700' },
          { label: 'Study Streak', value: '12 days', trend: 'personal best!', icon: '🔥', bg: 'bg-amber-50', text: 'text-amber-700' },
          { label: 'Burnout Risk', value: 'Low', trend: '1 flag this week', icon: '💚', bg: 'bg-purple-50', text: 'text-purple-700' },
        ].map(s => (
          <div key={s.label} className="card hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 rounded-xl ${s.bg} ${s.text} flex items-center justify-center text-xl mb-2`}>{s.icon}</div>
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className="text-2xl font-heading font-bold text-gray-800 mt-0.5">{s.value}</p>
            <p className="text-xs text-gray-400 mt-1">{s.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Score History */}
        <div className="card">
          <h3 className="font-heading font-semibold text-gray-700 mb-4">Consistency Score Over Time</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={demoScoreHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <Tooltip formatter={v => [`${v}%`, 'Score']} contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Line type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4, fill: '#3B82F6' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Sentiment Pie */}
        <div className="card">
          <h3 className="font-heading font-semibold text-gray-700 mb-4">Reflection Sentiment</h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="50%" height={220}>
              <PieChart>
                <Pie data={sentimentData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {sentimentData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v, n) => [v, n]} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {sentimentData.map(s => (
                <div key={s.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-sm text-gray-600">{s.name}</span>
                  <span className="text-sm font-semibold text-gray-800 ml-auto">{s.value}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-400">5 total reflections</p>
                <p className="text-xs text-green-600 font-medium mt-0.5">60% positive sentiment</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="card">
        <h3 className="font-heading font-semibold text-gray-700 mb-4">Weekly Activity — Tasks & Hours</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={demoWeeklyActivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9ca3af' }} />
            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} />
            <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="tasks" fill="#3B82F6" radius={[4,4,0,0]} name="Tasks Completed" />
            <Bar dataKey="hours" fill="#10B981" radius={[4,4,0,0]} name="Hours Studied" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Per-Goal breakdown */}
      <div className="card">
        <h3 className="font-heading font-semibold text-gray-700 mb-4">Goal-wise Progress</h3>
        <div className="space-y-4">
          {demoGoals.map((g, i) => (
            <div key={g.id}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-700 font-medium truncate max-w-xs">{g.title}</span>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs text-gray-400">{g.tasks.completed}/{g.tasks.total} tasks</span>
                  <span className="text-sm font-bold text-gray-800">{g.progress}%</span>
                </div>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-3 rounded-full transition-all duration-700"
                  style={{ width: `${g.progress}%`, backgroundColor: COLORS[i % COLORS.length] }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="card">
        <h3 className="font-heading font-semibold text-gray-700 mb-4">Consistency Score Breakdown</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <span className="font-semibold text-gray-800">{Math.round(item.val * 100)}%</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full">
                  <div className="h-2.5 rounded-full" style={{ width: `${item.val * 100}%`, backgroundColor: item.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-center justify-center bg-gray-50 rounded-xl p-6">
            <p className="text-sm text-gray-500 mb-2">Overall Consistency</p>
            <p className="text-6xl font-heading font-bold text-blue-600">83%</p>
            <p className="text-sm text-green-600 font-medium mt-2">↑ +5% from last week</p>
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-400">Keep it up! You're on track</p>
              <p className="text-xs text-gray-400">to complete your goals on time.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
