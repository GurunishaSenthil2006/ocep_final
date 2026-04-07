import { useEffect, useState } from 'react';
import { objectiveService } from '../services/objectiveService';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';

const BLOOM = ['', 'Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'];

export default function Objectives() {
  const [objectives, setObjectives] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showObjModal, setShowObjModal] = useState(false);
  const [showAsmModal, setShowAsmModal] = useState(false);
  const [selectedObj, setSelectedObj] = useState(null);
  const [objForm, setObjForm] = useState({ course_code: '', objective: '', bloom_level: 1 });
  const [asmForm, setAsmForm] = useState({ title: '', type: 'assignment', due_date: '', max_marks: 100 });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetch = () => Promise.all([objectiveService.getAll(), objectiveService.getAssessments()])
    .then(([or, ar]) => { setObjectives(or.data.data || []); setAssessments(ar.data.data || []); })
    .finally(() => setLoading(false));

  useEffect(() => { fetch(); }, []);

  const createObj = async (e) => {
    e.preventDefault(); setSaving(true); setError('');
    try { await objectiveService.create(objForm); setShowObjModal(false); fetch(); }
    catch (err) { setError(err.response?.data?.message || 'Error'); }
    finally { setSaving(false); }
  };

  const createAsm = async (e) => {
    e.preventDefault(); setSaving(true); setError('');
    try { await objectiveService.addAssessment(selectedObj.id, asmForm); setShowAsmModal(false); fetch(); }
    catch (err) { setError(err.response?.data?.message || 'Error'); }
    finally { setSaving(false); }
  };

  const deleteObj = async (id) => {
    if (!confirm('Delete this objective?')) return;
    await objectiveService.delete(id); fetch();
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h2 className="text-2xl font-heading font-bold text-gray-800">Course Objectives</h2><p className="text-gray-500 text-sm mt-0.5">Define and map your course learning outcomes</p></div>
        <button onClick={() => { setObjForm({ course_code: '', objective: '', bloom_level: 1 }); setError(''); setShowObjModal(true); }} className="btn-primary">＋ Add Objective</button>
      </div>

      {objectives.length === 0 ? (
        <div className="card text-center py-16"><div className="text-5xl mb-3">🏫</div><p className="text-gray-400">No objectives yet.</p><button onClick={() => setShowObjModal(true)} className="btn-primary mt-4">Add First Objective</button></div>
      ) : (
        <div className="space-y-4">
          {objectives.map(obj => (
            <div key={obj.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-0.5 rounded">{obj.course_code}</span>
                  <span className="bg-purple-100 text-purple-700 text-xs font-medium px-2 py-0.5 rounded">L{obj.bloom_level}: {BLOOM[obj.bloom_level]}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setSelectedObj(obj); setAsmForm({ title: '', type: 'assignment', due_date: '', max_marks: 100 }); setError(''); setShowAsmModal(true); }} className="text-xs btn-secondary py-1 px-3">＋ Assessment</button>
                  <button onClick={() => deleteObj(obj.id)} className="text-xs btn-danger py-1 px-3">Delete</button>
                </div>
              </div>
              <p className="text-gray-800 font-medium">{obj.objective}</p>
              {obj.Assessments?.length > 0 && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Mapped Assessments</p>
                  {obj.Assessments.map(a => (
                    <div key={a.id} className="flex items-center gap-3 bg-gray-50 rounded-lg p-2">
                      <span className="bg-gray-200 text-gray-600 text-xs px-2 py-0.5 rounded capitalize">{a.type}</span>
                      <span className="text-sm text-gray-700 flex-1">{a.title}</span>
                      {a.due_date && <span className="text-xs text-gray-400">Due: {new Date(a.due_date).toLocaleDateString()}</span>}
                      <span className="text-xs text-gray-500">{a.max_marks} marks</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showObjModal} onClose={() => setShowObjModal(false)} title="Add Course Objective">
        {error && <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm mb-4">{error}</div>}
        <form onSubmit={createObj} className="space-y-4">
          <div><label className="label">Course Code *</label><input className="input" placeholder="e.g. CS301" value={objForm.course_code} onChange={e => setObjForm({...objForm, course_code: e.target.value})} required /></div>
          <div><label className="label">Objective *</label><textarea className="input" rows={3} placeholder="Students will be able to..." value={objForm.objective} onChange={e => setObjForm({...objForm, objective: e.target.value})} required /></div>
          <div><label className="label">Bloom's Taxonomy Level</label>
            <select className="input" value={objForm.bloom_level} onChange={e => setObjForm({...objForm, bloom_level: parseInt(e.target.value)})}>
              {BLOOM.slice(1).map((b, i) => <option key={i+1} value={i+1}>Level {i+1}: {b}</option>)}
            </select></div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? 'Saving...' : 'Add Objective'}</button>
            <button type="button" onClick={() => setShowObjModal(false)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={showAsmModal} onClose={() => setShowAsmModal(false)} title={`Add Assessment → ${selectedObj?.course_code}`}>
        {error && <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm mb-4">{error}</div>}
        <form onSubmit={createAsm} className="space-y-4">
          <div><label className="label">Assessment Title *</label><input className="input" placeholder="e.g. Midterm Exam" value={asmForm.title} onChange={e => setAsmForm({...asmForm, title: e.target.value})} required /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Type</label>
              <select className="input" value={asmForm.type} onChange={e => setAsmForm({...asmForm, type: e.target.value})}>
                <option value="quiz">Quiz</option><option value="assignment">Assignment</option><option value="exam">Exam</option><option value="project">Project</option>
              </select></div>
            <div><label className="label">Max Marks</label><input className="input" type="number" min={1} value={asmForm.max_marks} onChange={e => setAsmForm({...asmForm, max_marks: parseInt(e.target.value)})} /></div>
          </div>
          <div><label className="label">Due Date</label><input className="input" type="date" value={asmForm.due_date} onChange={e => setAsmForm({...asmForm, due_date: e.target.value})} /></div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? 'Adding...' : 'Add Assessment'}</button>
            <button type="button" onClick={() => setShowAsmModal(false)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
