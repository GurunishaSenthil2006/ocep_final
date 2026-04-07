import { useEffect, useState } from 'react';
import { goalService } from '../services/goalService';
import { studyPlanService } from '../services/studyPlanService';
import { taskService } from '../services/taskService';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';

export default function StudyPlan() {
  const [goals, setGoals] = useState([]);
  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [planForm, setPlanForm] = useState({ goal_id: '', title: '', start_date: '', end_date: '' });
  const [taskForm, setTaskForm] = useState({ title: '', due_date: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([goalService.getAll(), studyPlanService.getAll()])
      .then(([gr, pr]) => { setGoals(gr.data.data || []); setPlans(pr.data.data || []); })
      .finally(() => setLoading(false));
  }, []);

  const loadTasks = (plan) => {
    setSelectedPlan(plan);
    taskService.getByPlan(plan.id).then(r => setTasks(r.data.data || []));
  };

  const createPlan = async (e) => {
    e.preventDefault(); setSaving(true); setError('');
    try {
      await studyPlanService.create(planForm);
      const r = await studyPlanService.getAll();
      setPlans(r.data.data || []); setShowPlanModal(false);
    } catch (err) { setError(err.response?.data?.message || 'Error'); }
    finally { setSaving(false); }
  };

  const createTask = async (e) => {
    e.preventDefault(); setSaving(true); setError('');
    try {
      await taskService.create({ ...taskForm, study_plan_id: selectedPlan.id });
      const r = await taskService.getByPlan(selectedPlan.id);
      setTasks(r.data.data || []); setShowTaskModal(false); setTaskForm({ title: '', due_date: '' });
    } catch (err) { setError(err.response?.data?.message || 'Error'); }
    finally { setSaving(false); }
  };

  const toggleTask = async (task) => {
    await taskService.updateStatus(task.id, !task.is_completed);
    setTasks(tasks.map(t => t.id === task.id ? { ...t, is_completed: !t.is_completed } : t));
  };

  const deleteTask = async (id) => {
    await taskService.delete(id);
    setTasks(tasks.filter(t => t.id !== id));
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner /></div>;

  const completedCount = tasks.filter(t => t.is_completed).length;
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h2 className="text-2xl font-heading font-bold text-gray-800">Study Plans</h2><p className="text-gray-500 text-sm mt-0.5">Organize your learning journey</p></div>
        <button onClick={() => { setPlanForm({ goal_id: goals[0]?.id || '', title: '', start_date: '', end_date: '' }); setError(''); setShowPlanModal(true); }} className="btn-primary">＋ New Plan</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Plans list */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="font-heading font-semibold text-gray-700 text-sm uppercase tracking-wide">Your Plans</h3>
          {plans.length === 0 ? (
            <div className="card text-center py-8"><p className="text-gray-400 text-sm">No study plans yet</p></div>
          ) : plans.map(p => (
            <div key={p.id} onClick={() => loadTasks(p)}
              className={`card cursor-pointer hover:shadow-md transition-all ${selectedPlan?.id === p.id ? 'ring-2 ring-blue-500' : ''}`}>
              <p className="font-medium text-gray-800">{p.title}</p>
              <p className="text-xs text-gray-400 mt-1">Goal: {p.Goal?.title || '—'}</p>
              {p.Tasks && (
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{p.Tasks.filter(t => t.is_completed).length}/{p.Tasks.length} tasks</span>
                    <span>{p.Tasks.length > 0 ? Math.round((p.Tasks.filter(t => t.is_completed).length / p.Tasks.length) * 100) : 0}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full">
                    <div className="h-1.5 bg-blue-500 rounded-full" style={{ width: `${p.Tasks.length > 0 ? Math.round((p.Tasks.filter(t => t.is_completed).length / p.Tasks.length) * 100) : 0}%` }}></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Tasks panel */}
        <div className="lg:col-span-2">
          {!selectedPlan ? (
            <div className="card text-center py-16"><div className="text-4xl mb-2">📋</div><p className="text-gray-400">Select a plan to manage tasks</p></div>
          ) : (
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-heading font-semibold text-gray-800">{selectedPlan.title}</h3>
                  <p className="text-sm text-gray-500">{completedCount}/{tasks.length} tasks · {progress}% complete</p>
                </div>
                <button onClick={() => { setTaskForm({ title: '', due_date: '' }); setError(''); setShowTaskModal(true); }} className="btn-primary text-sm py-1.5 px-3">＋ Add Task</button>
              </div>
              <div className="h-2 bg-gray-100 rounded-full mb-4">
                <div className="h-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
              </div>
              {tasks.length === 0 ? (
                <p className="text-gray-400 text-sm text-center py-8">No tasks yet. Add your first task!</p>
              ) : (
                <div className="space-y-2">
                  {tasks.map(t => (
                    <div key={t.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${t.is_completed ? 'bg-green-50 border-green-100' : 'bg-white border-gray-100 hover:border-gray-200'}`}>
                      <input type="checkbox" checked={t.is_completed} onChange={() => toggleTask(t)} className="w-4 h-4 rounded border-gray-300 text-blue-600 cursor-pointer" />
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${t.is_completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>{t.title}</p>
                        {t.due_date && <p className="text-xs text-gray-400">Due: {new Date(t.due_date).toLocaleDateString()}</p>}
                      </div>
                      <button onClick={() => deleteTask(t.id)} className="text-gray-300 hover:text-red-500 transition-colors text-sm">✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={showPlanModal} onClose={() => setShowPlanModal(false)} title="Create Study Plan">
        {error && <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm mb-4">{error}</div>}
        <form onSubmit={createPlan} className="space-y-4">
          <div><label className="label">Linked Goal *</label>
            <select className="input" value={planForm.goal_id} onChange={e => setPlanForm({...planForm, goal_id: e.target.value})} required>
              <option value="">Select goal...</option>
              {goals.map(g => <option key={g.id} value={g.id}>{g.title}</option>)}
            </select></div>
          <div><label className="label">Plan Title *</label><input className="input" placeholder="e.g. Week 1 – Arrays & Strings" value={planForm.title} onChange={e => setPlanForm({...planForm, title: e.target.value})} required /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Start Date</label><input className="input" type="date" value={planForm.start_date} onChange={e => setPlanForm({...planForm, start_date: e.target.value})} /></div>
            <div><label className="label">End Date</label><input className="input" type="date" value={planForm.end_date} onChange={e => setPlanForm({...planForm, end_date: e.target.value})} /></div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? 'Creating...' : 'Create Plan'}</button>
            <button type="button" onClick={() => setShowPlanModal(false)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={showTaskModal} onClose={() => setShowTaskModal(false)} title="Add Task">
        {error && <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm mb-4">{error}</div>}
        <form onSubmit={createTask} className="space-y-4">
          <div><label className="label">Task Title *</label><input className="input" placeholder="e.g. Complete 10 LeetCode problems" value={taskForm.title} onChange={e => setTaskForm({...taskForm, title: e.target.value})} required /></div>
          <div><label className="label">Due Date</label><input className="input" type="date" value={taskForm.due_date} onChange={e => setTaskForm({...taskForm, due_date: e.target.value})} /></div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? 'Adding...' : 'Add Task'}</button>
            <button type="button" onClick={() => setShowTaskModal(false)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
