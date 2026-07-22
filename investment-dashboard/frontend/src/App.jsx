import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Investments from './pages/Investments';
import Finance from './pages/Finance';
import { authService } from './services/api';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav className="navbar">
      <a href="/" className="navbar-brand">Investment Dashboard</a>
      {isAuthenticated && (
        <>
          <ul className="navbar-nav">
            <li><a href="/" className="nav-link">Overview</a></li>
            <li><a href="/investments" className="nav-link">Portfolio</a></li>
            <li><a href="/finance" className="nav-link">Finance</a></li>
          </ul>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'white' }}>Welcome, {user?.username}</span>
            <button className="btn btn-danger" onClick={logout} style={{ padding: '0.5rem 1rem' }}>
              Logout
            </button>
          </div>
        </>
      )}
    </nav>
  );
};

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="container"><p>Loading...</p></div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path="/investments" element={
        <ProtectedRoute>
          <Investments />
        </ProtectedRoute>
      } />
      <Route path="/finance" element={
        <ProtectedRoute>
          <Finance />
        </ProtectedRoute>
      } />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Navbar />
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
