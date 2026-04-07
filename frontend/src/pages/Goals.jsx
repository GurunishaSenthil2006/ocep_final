import { useEffect, useState } from 'react';
import { goalService } from '../services/goalService';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';

const STATUS_BADGE = { active: 'badge-active', completed: 'badge-completed', abandoned: 'badge-abandoned' };

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editGoal, setEditGoal] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', target_date: '', status: 'active' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const fetch = () => goalService.getAll().then(r => setGoals(r.data.data || [])).finally(() => setLoading(false));
  useEffect(() => { fetch(); }, []);

  const openCreate = () => { setEditGoal(null); setForm({ title: '', description: '', target_date: '', status: 'active' }); setError(''); setShowModal(true); };
  const openEdit = (g) => { setEditGoal(g); setForm({ title: g.title, description: g.description || '', target_date: g.target_date || '', status: g.status }); setError(''); setShowModal(true); };

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true); setError('');
    try {
      if (editGoal) { await goalService.update(editGoal.id, form); }
      else { await goalService.create(form); }
      setShowModal(false); fetch();
    } catch (err) { setError(err.response?.data?.message || 'Error saving goal'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this goal?')) return;
    await goalService.delete(id); fetch();
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h2 className="text-2xl font-heading font-bold text-gray-800">My Goals</h2><p className="text-gray-500 text-sm mt-0.5">Track what matters most</p></div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">＋ New Goal</button>
      </div>

      {goals.length === 0 ? (
        <div className="card text-center py-16">
          <div className="text-5xl mb-3">🎯</div>
          <p className="text-gray-500 font-medium">No goals yet. Create your first goal!</p>
          <button onClick={openCreate} className="btn-primary mt-4">Create Goal</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {goals.map(g => (
            <div key={g.id} className="card hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between mb-2">
                <span className={STATUS_BADGE[g.status]}>{g.status}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(g)} className="p-1.5 text-gray-400 hover:text-blue-600 rounded transition-colors">✏️</button>
                  <button onClick={() => handleDelete(g.id)} className="p-1.5 text-gray-400 hover:text-red-500 rounded transition-colors">🗑️</button>
                </div>
              </div>
              <h3 className="font-heading font-semibold text-gray-800 text-lg mb-1">{g.title}</h3>
              {g.description && <p className="text-gray-500 text-sm line-clamp-2 mb-2">{g.description}</p>}
              {g.target_date && <p className="text-xs text-blue-600 font-medium">📅 Due: {new Date(g.target_date).toLocaleDateString()}</p>}
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editGoal ? 'Edit Goal' : 'Create New Goal'}>
        {error && <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm mb-4">{error}</div>}
        <form onSubmit={handleSave} className="space-y-4">
          <div><label className="label">Goal Title *</label><input className="input" placeholder="e.g. Master Data Structures" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required /></div>
          <div><label className="label">Description</label><textarea className="input" rows={3} placeholder="What do you want to achieve?" value={form.description} onChange={e => setForm({...form, description: e.target.value})} /></div>
          <div><label className="label">Target Date</label><input className="input" type="date" value={form.target_date} onChange={e => setForm({...form, target_date: e.target.value})} /></div>
          {editGoal && <div><label className="label">Status</label>
            <select className="input" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
              <option value="active">Active</option><option value="completed">Completed</option><option value="abandoned">Abandoned</option>
            </select></div>}
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? 'Saving...' : (editGoal ? 'Update Goal' : 'Create Goal')}</button>
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
