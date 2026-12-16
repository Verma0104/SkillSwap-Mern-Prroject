import { useEffect, useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import './MyRequests.css';

export default function MyRequests() {
  const { user, refreshUser } = useContext(AuthContext);
  const [reqs, setReqs] = useState([]);
  const [toast, setToast] = useState('');
  const myId = String(user?._id || user?.id || '');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchReq = async () => {
    try {
      const { data } = await api.get('/requests');
      setReqs(data.requests || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReq();
  }, []);

  const handleAccept = async (id) => {
    const meetingNote = window.prompt(
      'Enter meeting link or schedule note:',
      'Google Meet / Study Room at 5:00 PM'
    );
    if (meetingNote === null) return;
    await api.put(`/requests/${id}`, { status: 'Accepted', meetingNote });
    fetchReq();
    showToast('Session accepted & meeting note shared!');
  };

  const handleReject = async (id) => {
    await api.put(`/requests/${id}`, { status: 'Rejected' });
    fetchReq();
    showToast('Request rejected.');
  };

  const handleComplete = async (id) => {
    const rating = window.prompt('Rate this session from 1 to 5:', '5');
    if (rating === null) return;
    try {
      const { data } = await api.put(`/requests/${id}`, { status: 'Completed', rating });
      await refreshUser();
      fetchReq();
      showToast(data.message || 'Session completed & credits transferred!');
    } catch (err) {
      showToast(err.response?.data?.message || 'Error completing session');
    }
  };

  const completedSessions = reqs.filter((r) => r.status === 'Completed');

  return (
    <div className="my-requests-container">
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

      <h2 className="my-requests-heading">My Learning & Teaching Sessions</h2>

      {reqs.length === 0 && (
        <p style={{ color: '#64748b' }}>No session requests yet. Explore skills to book one!</p>
      )}

      {reqs.map((r) => {
        const amIMentor = String(r.toUser?._id || r.toUser) === myId;
        const amILearner = String(r.fromUser?._id || r.fromUser) === myId;

        return (
          <div key={r._id} className="request-card">
            <p>
              <b>Skill:</b> {r.wantedSkill?.title} ({r.credits} Credits) •{' '}
              <b>Role:</b> {amIMentor ? 'Teaching' : 'Learning'}
            </p>
            <p>
              <b>Learner:</b> {r.fromUser?.name} | <b>Mentor:</b> {r.toUser?.name}
            </p>
            <p>
              <b>Status:</b> {r.status}
            </p>

            {r.status === 'Pending' && amIMentor && (
              <div className="request-actions">
                <button className="accept-btn" onClick={() => handleAccept(r._id)}>
                  Accept & Schedule
                </button>
                <button className="reject-btn" onClick={() => handleReject(r._id)}>
                  Reject
                </button>
              </div>
            )}

            {r.status === 'Accepted' && (
              <div>
                <p className="match-message">
                  Scheduled: {r.meetingNote || 'Ready to connect and learn!'}
                </p>
                {amILearner && (
                  <div className="request-actions">
                    <button className="accept-btn" onClick={() => handleComplete(r._id)}>
                      Complete Session & Transfer {r.credits} Credits
                    </button>
                  </div>
                )}
              </div>
            )}

            {r.status === 'Completed' && (
              <p className="match-message">
                Completed • Rated {r.rating || 5} ★ ({r.credits} Credits Transferred)
              </p>
            )}
          </div>
        );
      })}

      {/* Credit Passbook / Transaction History */}
      <div
        style={{
          marginTop: '36px',
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '20px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '1.15rem', color: '#0f172a' }}>Credit Passbook / History</h3>
          <span
            style={{
              background: '#ecfdf5',
              color: '#065f46',
              padding: '4px 12px',
              borderRadius: '999px',
              fontSize: '0.84rem',
              fontWeight: 700
            }}
          >
            Current Balance: {user?.credits ?? 10} Credits
          </span>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ background: '#f1f5f9', textAlign: 'left' }}>
              <th style={{ padding: '10px 12px' }}>Activity</th>
              <th style={{ padding: '10px 12px' }}>Peer</th>
              <th style={{ padding: '10px 12px' }}>Status</th>
              <th style={{ padding: '10px 12px' }}>Credits</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderTop: '1px solid #e2e8f0' }}>
              <td style={{ padding: '10px 12px' }}>Joining Starter Bonus</td>
              <td style={{ padding: '10px 12px' }}>SkillSwap System</td>
              <td style={{ padding: '10px 12px' }}>Credited</td>
              <td style={{ padding: '10px 12px', color: '#059669', fontWeight: 700 }}>+10 Credits</td>
            </tr>
            {completedSessions.map((c) => {
              const taught = String(c.toUser?._id || c.toUser) === myId;
              return (
                <tr key={c._id} style={{ borderTop: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '10px 12px' }}>
                    {taught ? `Taught ${c.wantedSkill?.title}` : `Learned ${c.wantedSkill?.title}`}
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    {taught ? c.fromUser?.name : c.toUser?.name}
                  </td>
                  <td style={{ padding: '10px 12px' }}>Completed ({c.rating || 5} ★)</td>
                  <td
                    style={{
                      padding: '10px 12px',
                      color: taught ? '#059669' : '#dc2626',
                      fontWeight: 700
                    }}
                  >
                    {taught ? `+${c.credits} Credits` : `-${c.credits} Credits`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}