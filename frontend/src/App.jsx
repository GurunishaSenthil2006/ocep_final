import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Goals from './pages/Goals';
import StudyPlan from './pages/StudyPlan';
import Reflections from './pages/Reflections';
import Analytics from './pages/Analytics';
import Objectives from './pages/Objectives';
import AdminPanel from './pages/AdminPanel';
import Layout from './components/Layout';

function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-700"></div></div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="goals" element={<ProtectedRoute roles={['student','admin']}><Goals /></ProtectedRoute>} />
            <Route path="study-plans" element={<ProtectedRoute roles={['student','admin']}><StudyPlan /></ProtectedRoute>} />
            <Route path="reflections" element={<ProtectedRoute roles={['student','admin']}><Reflections /></ProtectedRoute>} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="objectives" element={<ProtectedRoute roles={['faculty','admin']}><Objectives /></ProtectedRoute>} />
            <Route path="admin" element={<ProtectedRoute roles={['admin']}><AdminPanel /></ProtectedRoute>} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
