import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { notificationService } from '../services/notificationService';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [showNotif, setShowNotif] = useState(false);

  useEffect(() => {
    notificationService.getAll().then(r => setNotifications(r.data.data || [])).catch(() => {});
  }, []);

  const handleLogout = () => { logout(); navigate('/login'); };
  const unread = notifications.filter(n => !n.is_read).length;

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['admin','faculty','student'] },
    { path: '/goals', label: 'Goals', icon: '🎯', roles: ['student','admin'] },
    { path: '/study-plans', label: 'Study Plans', icon: '📚', roles: ['student','admin'] },
    { path: '/reflections', label: 'Reflections', icon: '✍️', roles: ['student','admin'] },
    { path: '/analytics', label: 'Analytics', icon: '📈', roles: ['admin','faculty','student'] },
    { path: '/objectives', label: 'Objectives', icon: '🏫', roles: ['faculty','admin'] },
    { path: '/admin', label: 'Admin Panel', icon: '⚙️', roles: ['admin'] },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 flex flex-col shadow-xl">
        <div className="p-6 border-b border-blue-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center text-blue-900 font-bold text-sm">OC</div>
            <span className="text-white font-heading font-semibold text-lg">OCEP</span>
          </div>
          <p className="text-blue-300 text-xs mt-1">Consistency Evaluation</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.filter(n => n.roles.includes(user?.role)).map(item => (
            <NavLink key={item.path} to={item.path}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 ${isActive ? 'bg-blue-600 text-white font-medium' : 'text-blue-200 hover:bg-blue-700 hover:text-white'}`}>
              <span>{item.icon}</span>{item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-blue-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-cyan-400 flex items-center justify-center text-blue-900 font-bold text-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-white text-sm font-medium truncate w-28">{user?.name}</p>
              <p className="text-blue-300 text-xs capitalize">{user?.role}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full text-blue-300 hover:text-white text-sm py-1.5 rounded hover:bg-blue-700 transition-colors">Sign out →</button>
        </div>
      </aside>
      {/* Main */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm">
          <h1 className="text-gray-800 font-heading font-semibold text-lg">
            {user?.role === 'admin' ? 'Admin Dashboard' : user?.role === 'faculty' ? 'Faculty Portal' : 'Student Portal'}
          </h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button onClick={() => { setShowNotif(!showNotif); if (!showNotif && unread > 0) notificationService.markRead().then(() => setNotifications(n => n.map(x => ({...x, is_read: true})))); }}
                className="relative p-2 text-gray-500 hover:text-blue-700 transition-colors">
                🔔
                {unread > 0 && <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">{unread}</span>}
              </button>
              {showNotif && (
                <div className="absolute right-0 mt-1 w-80 bg-white rounded-xl shadow-lg border border-gray-100 z-50 max-h-80 overflow-y-auto">
                  <div className="p-3 border-b border-gray-100"><p className="font-medium text-sm text-gray-700">Notifications</p></div>
                  {notifications.length === 0 ? <p className="p-4 text-sm text-gray-500">No notifications</p> : notifications.map(n => (
                    <div key={n.id} className={`p-3 border-b border-gray-50 text-sm ${!n.is_read ? 'bg-blue-50' : ''}`}>
                      <p className="text-gray-700">{n.message}</p>
                      <p className="text-gray-400 text-xs mt-1">{new Date(n.created_at).toLocaleDateString()}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
