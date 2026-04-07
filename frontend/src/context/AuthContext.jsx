import { createContext, useContext, useReducer, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

const initialState = { user: null, token: null, isAuthenticated: false, loading: true };

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN': return { ...state, user: action.payload.user, token: action.payload.token, isAuthenticated: true, loading: false };
    case 'LOGOUT': return { ...initialState, loading: false };
    case 'SET_LOADING': return { ...state, loading: action.payload };
    default: return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const token = localStorage.getItem('ocep_token');
    const user = localStorage.getItem('ocep_user');
    if (token && user) {
      dispatch({ type: 'LOGIN', payload: { token, user: JSON.parse(user) } });
    } else {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    const { token, data } = res.data;
    localStorage.setItem('ocep_token', token);
    localStorage.setItem('ocep_user', JSON.stringify(data));
    dispatch({ type: 'LOGIN', payload: { token, user: data } });
    return data;
  };

  const register = async (name, email, password, role) => {
    const res = await api.post('/auth/register', { name, email, password, role });
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('ocep_token');
    localStorage.removeItem('ocep_user');
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
