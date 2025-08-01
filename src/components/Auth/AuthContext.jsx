import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    console.info('Token:', storedToken);
    if (storedToken) {
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  // Add route protection logic
  useEffect(() => {
    if (loading) return;

    // If user is authenticated and tries to access login page, redirect to home
    if (token && location.pathname === '/login') {
      navigate('/');
      return;
    }

    // If user is not authenticated and tries to access protected page, redirect to login
    if (!token && location.pathname !== '/login') {
      navigate('/login');
    }
  }, [token, loading, navigate, location.pathname]);

  const login = async (email, password) => {
    try {
      const response = await fetch('https://g2u.mavenerp.in/g2uapi/public/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!data.status) {
        toast.error(data.message || 'Login failed');
        return { success: false };
      }

      setToken(data.token);
      console.table('Token:', data)
      localStorage.setItem('token', data.token);
      toast.success(data.message || 'Login successful');
      
      // Redirect to home or previous location
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
      
      return { success: true };
    } catch (error) {
      toast.error('Network error. Please try again.');
      return { success: false };
    }
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
    toast.info('Logged out successfully');
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  return token ? children : null;
}