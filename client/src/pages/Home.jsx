import { Link, useNavigate } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import SkillCard from '../components/SkillCard';
import './Home.css';

export default function Home() {
  const { user } = useContext(AuthContext);
  const [trending, setTrending] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadTrending = async () => {
      try {
        const { data } = await api.get('/skills');
        setTrending((data.skills || []).slice(0, 4));
      } catch (err) {
        console.error(err);
      }
    };
    loadTrending();
  }, []);

  const handleCardAction = () => {
    if (!user) {
      navigate('/login');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="home-wrapper">
      <span className="home-badge">Peer-to-Peer Skill Exchange</span>
      <h1 className="home-title">Learn What You Need. Teach What You Know.</h1>
      <p className="home-subtitle">
        A peer-to-peer learning platform where skills are shared directly between learners.
        Upload your certificate, verify mentors before booking, and grow together.
      </p>

      <div className="home-actions">
        {user ? (
          <>
            <Link to="/profile" className="home-btn-primary">Go to My Profile</Link>
            <Link to="/dashboard" className="home-btn-secondary">Explore Skills</Link>
          </>
        ) : (
          <>
            <Link to="/register" className="home-btn-primary">Get Started (10 Free Credits)</Link>
            <Link to="/login" className="home-btn-secondary">Sign In</Link>
          </>
        )}
      </div>

      <div className="home-features">
        <div className="home-feature-card">
          <h3>1. Upload Your Certificate</h3>
          <p>
            Share any skill you can teach along with your certificate or work proof document so learners know your expertise.
          </p>
        </div>
        <div className="home-feature-card">
          <h3>2. View Proof & Book</h3>
          <p>
            Inspect peer certificates directly on every skill card before sending a 1-on-1 session request.
          </p>
        </div>
        <div className="home-feature-card">
          <h3>3. Complete & Swap Credits</h3>
          <p>
            Start with 10 free credits, learn new skills, and earn more credits whenever you teach a session.
          </p>
        </div>
      </div>

      {trending.length > 0 && (
        <div style={{ marginTop: '56px', textAlign: 'left' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', color: '#0f172a' }}>Trending Peer Skills</h2>
              <p style={{ fontSize: '0.92rem', color: '#475569' }}>
                Inspect mentor certificates or sign in to book a 1-on-1 session
              </p>
            </div>
            <button
              onClick={handleCardAction}
              style={{ background: 'none', border: 'none', color: '#059669', fontWeight: 700, cursor: 'pointer', fontSize: '0.92rem' }}
            >
              View All Skills →
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
            {trending.map((s) => (
              <SkillCard
                key={s._id}
                skill={s}
                isGuest={!user}
                currentUserId={user?._id || user?.id}
                onRequest={handleCardAction}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}