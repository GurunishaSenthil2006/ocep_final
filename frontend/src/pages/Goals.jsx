import { useState } from 'react';
import { demoGoals, demoTasks } from '../data/demoData';

function ProgressRing({ percent, size = 64, stroke = 7, color = '#3B82F6' }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <svg width={size} height={size}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#F3F4F6" strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`} style={{ transition: 'stroke-dashoffset 0.6s ease' }} />
      <text x={size/2} y={size/2 + 4} textAnchor="middle" fontSize="13" fontWeight="600" fill="#1F2937">{percent}%</text>
    </svg>
  );
}

const STATUS_COLOR = {
  active: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  abandoned: 'bg-gray-100 text-gray-500',
};

export default function Goals() {
  const [goals] = useState(demoGoals);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? goals : goals.filter(g => g.status === filter);
  const selectedGoalTasks = selected ? demoTasks.filter(t => t.goal_id === selected.id) : [];
  const doneTasks = selectedGoalTasks.filter(t => t.is_completed).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-heading font-bold text-gray-800">My Goals</h2>
          <p className="text-gray-500 text-sm mt-0.5">Track what matters most</p>
        </div>
        <div className="flex gap-2">
          {['all', 'active', 'completed'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(g => {
          const ringColor = g.progress === 100 ? '#10B981' : g.progress >= 60 ? '#3B82F6' : '#F59E0B';
          return (
            <div key={g.id} onClick={() => setSelected(g === selected ? null : g)}
              className={`card cursor-pointer hover:shadow-md transition-all border-2 ${selected?.id === g.id ? 'border-blue-400' : 'border-transparent'}`}>
              <div className="flex items-start gap-4">
                <ProgressRing percent={g.progress} color={ringColor} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-heading font-semibold text-gray-800 text-sm leading-tight">{g.title}</h3>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${STATUS_COLOR[g.status]}`}>{g.status}</span>
                  </div>
                  <p className="text-gray-500 text-xs line-clamp-2 mb-2">{g.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>✅ {g.tasks.completed}/{g.tasks.total} tasks</span>
                    <span>📅 {new Date(g.target_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                </div>
              </div>

              <div className="mt-3">
                <div className="h-2 bg-gray-100 rounded-full">
                  <div className="h-2 rounded-full transition-all duration-700" style={{ width: `${g.progress}%`, backgroundColor: ringColor }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Task Detail Panel */}
      {selected && (
        <div className="card border-l-4 border-blue-500">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-heading font-semibold text-gray-800">{selected.title}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{doneTasks}/{selectedGoalTasks.length} tasks completed</p>
            </div>
            <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
          </div>

          {/* Task progress bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Task Progress</span>
              <span>{Math.round(doneTasks/selectedGoalTasks.length*100)}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-3 bg-blue-500 rounded-full transition-all duration-700"
                style={{ width: `${Math.round(doneTasks/selectedGoalTasks.length*100)}%` }} />
            </div>
            <div className="flex gap-4 mt-2 text-xs">
              <span className="text-green-600 font-medium">✓ {doneTasks} done</span>
              <span className="text-gray-400">{selectedGoalTasks.length - doneTasks} remaining</span>
            </div>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto">
            {selectedGoalTasks.map(t => (
              <div key={t.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${t.is_completed ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                  {t.is_completed && <span className="text-white text-xs">✓</span>}
                </div>
                <span className={`flex-1 text-sm ${t.is_completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>{t.title}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${t.is_completed ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                  {t.is_completed ? 'Done' : 'Pending'}
                </span>
                <span className="text-xs text-gray-400 ml-1">{new Date(t.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
