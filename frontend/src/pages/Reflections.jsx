import { useEffect, useState } from 'react';
import { goalService } from '../services/goalService';
import { reflectionService } from '../services/reflectionService';
import Spinner from '../components/Spinner';

const LABEL_STYLES = { positive: 'badge-positive', neutral: 'badge-neutral', negative: 'badge-negative' };

export default function Reflections() {
  const [goals, setGoals] = useState([]);
  const [reflections, setReflections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ goal_id: '', content: '' });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([goalService.getAll(), reflectionService.getAll()])
      .then(([gr, rr]) => {
        const gs = gr.data.data || [];
        setGoals(gs);
        setForm(f => ({ ...f, goal_id: gs[0]?.id || '' }));
        setReflections(rr.data.data || []);
      }).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.goal_id) return setError('Please select a goal');
    setSubmitting(true); setError(''); setResult(null);
    try {
      const r = await reflectionService.submit(form);
      setResult(r.data.data);
      setForm(f => ({ ...f, content: '' }));
      const rr = await reflectionService.getAll();
      setReflections(rr.data.data || []);
    } catch (err) { setError(err.response?.data?.message || 'Submission failed'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-bold text-gray-800">Reflections</h2>
        <p className="text-gray-500 text-sm mt-0.5">Submit your learning reflections and get AI insights</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submission form */}
        <div className="card">
          <h3 className="font-heading font-semibold text-gray-700 mb-4">New Reflection</h3>
          {error && <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm mb-4">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Select Goal *</label>
              <select className="input" value={form.goal_id} onChange={e => setForm({...form, goal_id: e.target.value})} required>
                <option value="">Choose a goal...</option>
                {goals.map(g => <option key={g.id} value={g.id}>{g.title}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Your Reflection *</label>
              <textarea className="input" rows={6} placeholder="How is your progress going? What did you learn? What challenges are you facing?" value={form.content} onChange={e => setForm({...form, content: e.target.value})} required minLength={20} />
              <p className="text-xs text-gray-400 mt-1">{form.content.length} characters</p>
            </div>
            <button type="submit" disabled={submitting || form.content.length < 20} className="btn-primary w-full py-2.5">
              {submitting ? '🤖 Analyzing...' : '✍️ Submit Reflection'}
            </button>
          </form>

          {result && (
            <div className="mt-4 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 rounded-xl p-4">
              <h4 className="font-heading font-semibold text-blue-800 mb-3 flex items-center gap-2">🤖 AI Analysis</h4>
              <div className="flex items-center gap-3 mb-3">
                <span className={`${LABEL_STYLES[result.sentiment_label]} text-sm px-3 py-1`}>{result.sentiment_label} sentiment</span>
                <span className="text-sm font-medium text-gray-700">Score: {(result.sentiment_score * 100).toFixed(0)}%</span>
                {result.burnout_risk && <span className="badge-negative text-sm px-3 py-1">⚠️ Burnout Risk</span>}
              </div>
              {result.suggestions && result.suggestions.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-blue-700 mb-1">Suggestions:</p>
                  <ul className="space-y-1">
                    {result.suggestions.map((s, i) => <li key={i} className="text-sm text-gray-600 flex gap-2"><span className="text-cyan-500">→</span>{s}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* History */}
        <div className="card">
          <h3 className="font-heading font-semibold text-gray-700 mb-4">Reflection History ({reflections.length})</h3>
          {reflections.length === 0 ? (
            <div className="text-center py-12"><div className="text-4xl mb-2">📓</div><p className="text-gray-400 text-sm">No reflections yet</p></div>
          ) : (
            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
              {reflections.map(r => (
                <div key={r.id} className="border border-gray-100 rounded-xl p-3 hover:border-blue-100 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400">{r.Goal?.title}</span>
                    <span className={LABEL_STYLES[r.sentiment_label]}>{r.sentiment_label}</span>
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-3">{r.content}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-gray-400">{new Date(r.submitted_at).toLocaleDateString()}</p>
                    {r.burnout_risk && <span className="text-xs text-red-500 font-medium">⚠️ Burnout risk</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
