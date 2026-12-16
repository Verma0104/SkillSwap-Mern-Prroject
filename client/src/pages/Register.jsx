import { useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './Register.css';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/register', form);
      login(data.user, data.token);
      navigate('/profile');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="register-container">
      <h2 className="register-heading">Create Account</h2>
      <input
        className="register-input"
        placeholder="Full Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        className="register-input"
        type="email"
        placeholder="Email (use admin@skillswap.com for Admin)"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />
      <input
        className="register-input"
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />
      <button type="submit" className="register-button">Register & Get 10 Free Credits</button>
      <p style={{ textAlign: 'center', fontSize: '0.88rem', color: '#475569' }}>
        Already have an account? <Link to="/login" style={{ color: '#059669', fontWeight: 600 }}>Login</Link>
      </p>
    </form>
  );
}
