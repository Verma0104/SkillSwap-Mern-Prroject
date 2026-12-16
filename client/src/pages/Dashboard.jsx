import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import SkillCard from '../components/SkillCard';
import { AuthContext } from '../context/AuthContext';
import './Dashboard.css';

const CATEGORIES = [
  'All',
  'Web Development',
  'Programming & DSA',
  'Database & Cloud',
  'Design & UI',
  'Other'
];

export default function Dashboard() {
  const { user, refreshUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [skills, setSkills] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sendingId, setSendingId] = useState(null);
  const [requestedIds, setRequestedIds] = useState([]);
  const [confirmSkill, setConfirmSkill] = useState(null);
  const [toast, setToast] = useState('');

  const myId = String(user?._id || user?.id || '');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchSkills = async () => {
    try {
      const { data } = await api.get(`/skills?search=${search}&category=${category}`);
      const all = data.skills || [];
      const peerSkills = all.filter((s) => String(s.user?._id || s.user) !== myId);
      setSkills(peerSkills);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchActiveRequests = async () => {
    try {
      const { data } = await api.get('/requests');
      const active = (data.requests || [])
        .filter(
          (r) =>
            String(r.fromUser?._id || r.fromUser) === myId &&
            (r.status === 'Pending' || r.status === 'Accepted')
        )
        .map((r) => String(r.wantedSkill?._id || r.wantedSkill));
      setRequestedIds(active);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSkills();
    fetchActiveRequests();
  }, [category, myId]);

  const handleRequest = async (skill) => {
    if (sendingId) return;
    setSendingId(skill._id);
    try {
      await api.post('/requests', {
        toUser: skill.user._id,
        wantedSkill: skill._id
      });
      await refreshUser();
      setRequestedIds((prev) => [...prev, String(skill._id)]);
      setConfirmSkill(skill);
      showToast(`Request sent to ${skill.user?.name || 'Mentor'}!`);
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not send request');
    } finally {
      setSendingId(null);
    }
  };

  return (
    <div className="dashboard-container">
      {toast && (
        <div
          style={{
            position: 'fixed',
            top: '76px',
            right: '20px',
            background: '#064e3b',
            color: '#ecfdf5',
            borderLeft: '4px solid #10b981',
            padding: '12px 18px',
            borderRadius: '8px',
            fontSize: '0.9rem',
            fontWeight: 600,
            boxShadow: '0 8px 20px rgba(15, 23, 42, 0.18)',
            zIndex: 999
          }}
        >
          ✓ {toast}
        </div>
      )}

      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Explore Peer Skills</h1>
          <p className="dashboard-subtitle">
            View mentor certificates and book 1-on-1 sessions using your credits
          </p>
        </div>
        <span
          style={{
            background: '#ecfdf5',
            color: '#065f46',
            padding: '7px 14px',
            borderRadius: '999px',
            fontWeight: 600,
            fontSize: '0.88rem'
          }}
        >
          Your Balance: {user?.credits ?? 10} Credits
        </span>
      </div>

      <div className="explore-bar" style={{ marginBottom: '12px' }}>
        <input
          className="search-input"
          placeholder="Search skills (e.g. React, Java, Python)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') fetchSkills();
          }}
        />
        <button type="button" onClick={fetchSkills} className="btn-search">
          Search
        </button>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '22px' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            style={{
              padding: '7px 15px',
              borderRadius: '999px',
              border: category === cat ? '1px solid #059669' : '1px solid #cbd5e1',
              background: category === cat ? '#059669' : '#ffffff',
              color: category === cat ? '#ffffff' : '#334155',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {skills.map((s) => (
          <SkillCard
            key={s._id}
            skill={s}
            onRequest={handleRequest}
            currentUserId={myId}
            isSending={sendingId === s._id}
            alreadyRequested={requestedIds.includes(String(s._id))}
          />
        ))}
      </div>

      {skills.length === 0 && (
        <div className="empty-state">
          <p>No peer skills found in this category right now.</p>
        </div>
      )}

      {confirmSkill && (
        <div
          onClick={() => setConfirmSkill(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '16px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              maxWidth: '420px',
              width: '100%',
              padding: '26px',
              textAlign: 'center',
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.25)'
            }}
          >
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                background: '#d1fae5',
                color: '#059669',
                fontSize: '1.6rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px'
              }}
            >
              ✓
            </div>
            <h3 style={{ fontSize: '1.25rem', color: '#0f172a', marginBottom: '8px' }}>
              Session Request Sent!
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.5, marginBottom: '18px' }}>
              Your request for <b>{confirmSkill.title}</b> ({confirmSkill.credits || 2} Credits) has been sent to{' '}
              <b>{confirmSkill.user?.name}</b>. Track status in My Sessions.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                onClick={() => setConfirmSkill(null)}
                style={{
                  padding: '9px 16px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  color: '#1e293b',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Stay Here
              </button>
              <button
                onClick={() => {
                  setConfirmSkill(null);
                  navigate('/requests');
                }}
                style={{
                  padding: '9px 18px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#059669',
                  color: '#ffffff',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Go to My Sessions →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}