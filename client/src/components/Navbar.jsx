import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <Link to={user ? "/profile" : "/"} className="navbar-brand">SkillSwap</Link>
      <div className="navbar-links">
        {user ? (
          <>
            <Link to="/profile" className="navbar-link">My Profile</Link>
            <Link to="/dashboard" className="navbar-link">Explore Skills</Link>
            <Link to="/requests" className="navbar-link">My Sessions</Link>
            {user.role === 'admin' && (
              <Link to="/admin" className="navbar-link" style={{ color: '#fbbf24' }}>Admin Panel</Link>
            )}
            <span className="navbar-credits">{user.credits ?? 10} Credits</span>
            <span className="navbar-user">{user.name}</span>
            <button
              className="navbar-logout-btn"
              onClick={() => {
                logout();
                navigate('/');
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/" className="navbar-link">Home</Link>
            <Link to="/login" className="navbar-link">Login</Link>
            <Link to="/register" className="navbar-register-btn">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
}
