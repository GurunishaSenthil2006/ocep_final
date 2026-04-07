import { useEffect, useState } from 'react';
import { userService } from '../services/userService';
import Spinner from '../components/Spinner';

const ROLE_COLORS = { admin: 'bg-red-100 text-red-700', faculty: 'bg-purple-100 text-purple-700', student: 'bg-blue-100 text-blue-700' };

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetch = () => userService.getAll().then(r => setUsers(r.data.data || [])).finally(() => setLoading(false));
  useEffect(() => { fetch(); }, []);

  const updateRole = async (id, role) => { await userService.updateRole(id, role); fetch(); };
  const toggleUser = async (id) => { await userService.toggle(id); fetch(); };
  const deleteUser = async (id) => { if (!confirm('Delete user permanently?')) return; await userService.delete(id); fetch(); };

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner /></div>;

  const filtered = filter === 'all' ? users : users.filter(u => u.role === filter);

  const counts = { total: users.length, admin: users.filter(u => u.role === 'admin').length, faculty: users.filter(u => u.role === 'faculty').length, student: users.filter(u => u.role === 'student').length };

  return (
    <div className="space-y-6">
      <div><h2 className="text-2xl font-heading font-bold text-gray-800">Admin Panel</h2><p className="text-gray-500 text-sm mt-0.5">Manage all users and system data</p></div>

      <div className="grid grid-cols-4 gap-4">
        {[['Total Users', counts.total, '👥', 'blue'], ['Admins', counts.admin, '⚙️', 'red'], ['Faculty', counts.faculty, '🎓', 'purple'], ['Students', counts.student, '📚', 'green']].map(([l, v, i, c]) => (
          <div key={l} className="card text-center"><div className="text-2xl mb-1">{i}</div><div className="text-2xl font-heading font-bold text-gray-800">{v}</div><div className="text-xs text-gray-400 mt-0.5">{l}</div></div>
        ))}
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-gray-700">User Management</h3>
          <div className="flex gap-2">
            {['all','admin','faculty','student'].map(r => (
              <button key={r} onClick={() => setFilter(r)} className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors capitalize ${filter === r ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{r}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Name</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Email</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Role</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Status</th>
                <th className="text-left py-2 px-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-xs">{u.name.charAt(0).toUpperCase()}</div>
                      <span className="font-medium text-gray-800">{u.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-gray-500">{u.email}</td>
                  <td className="py-3 px-3">
                    <select className={`text-xs font-medium px-2 py-1 rounded border-0 cursor-pointer ${ROLE_COLORS[u.role]}`} value={u.role} onChange={e => updateRole(u.id, e.target.value)}>
                      <option value="student">student</option><option value="faculty">faculty</option><option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${u.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{u.is_active ? 'Active' : 'Inactive'}</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex gap-2">
                      <button onClick={() => toggleUser(u.id)} className={`text-xs px-2 py-1 rounded font-medium transition-colors ${u.is_active ? 'bg-orange-50 text-orange-600 hover:bg-orange-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}>
                        {u.is_active ? 'Deactivate' : 'Activate'}
                      </button>
                      <button onClick={() => deleteUser(u.id)} className="text-xs px-2 py-1 rounded font-medium bg-red-50 text-red-600 hover:bg-red-100 transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p className="text-center text-gray-400 py-8 text-sm">No users found</p>}
        </div>
      </div>
    </div>
  );
}
