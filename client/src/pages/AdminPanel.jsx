import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [skills, setSkills] = useState([]);

  const loadAdminData = async () => {
    try {
      const [uRes, sRes] = await Promise.all([api.get('/auth/users'), api.get('/skills')]);
      setUsers(uRes.data.users || []);
      setSkills(sRes.data.skills || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const removeSkill = async (id) => {
    if (!window.confirm('Remove this skill?')) return;
    await api.delete(`/skills/${id}`);
    loadAdminData();
  };

  const removeUser = async (id) => {
    if (!window.confirm('Remove this user and their skills?')) return;
    await api.delete(`/auth/users/${id}`);
    loadAdminData();
  };

  return (
    <div style={{ maxWidth: '1050px', margin: '0 auto', padding: '28px 20px 56px' }}>
      <h1 style={{ fontSize: '1.7rem', color: '#0f172a', marginBottom: '6px' }}>Admin Moderation</h1>
      <p style={{ color: '#475569', marginBottom: '24px' }}>
        Monitor platform listings and remove spam or fake accounts
      </p>

      <h2 style={{ fontSize: '1.15rem', marginBottom: '12px' }}>Listed Skills ({skills.length})</h2>
      <div style={{ overflowX: 'auto', marginBottom: '32px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', border: '1px solid #e2e8f0' }}>
          <thead>
            <tr style={{ background: '#f1f5f9', textAlign: 'left' }}>
              <th style={{ padding: '12px' }}>Skill</th>
              <th style={{ padding: '12px' }}>Mentor</th>
              <th style={{ padding: '12px' }}>Certificate</th>
              <th style={{ padding: '12px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((s) => (
              <tr key={s._id} style={{ borderTop: '1px solid #e2e8f0' }}>
                <td style={{ padding: '12px' }}>{s.title}</td>
                <td style={{ padding: '12px' }}>{s.user?.name}</td>
                <td style={{ padding: '12px' }}>
                  <a href={`http://localhost:5000/uploads/${s.certificate}`} target="_blank" rel="noreferrer" style={{ color: '#059669', fontWeight: 600 }}>
                    View File
                  </a>
                </td>
                <td style={{ padding: '12px' }}>
                  <button
                    onClick={() => removeSkill(s._id)}
                    style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: '1.15rem', marginBottom: '12px' }}>Registered Users ({users.length})</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', border: '1px solid #e2e8f0' }}>
          <thead>
            <tr style={{ background: '#f1f5f9', textAlign: 'left' }}>
              <th style={{ padding: '12px' }}>Name</th>
              <th style={{ padding: '12px' }}>Email</th>
              <th style={{ padding: '12px' }}>Credits</th>
              <th style={{ padding: '12px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} style={{ borderTop: '1px solid #e2e8f0' }}>
                <td style={{ padding: '12px' }}>{u.name}</td>
                <td style={{ padding: '12px' }}>{u.email}</td>
                <td style={{ padding: '12px' }}>{u.credits}</td>
                <td style={{ padding: '12px' }}>
                  {u.role !== 'admin' && (
                    <button
                      onClick={() => removeUser(u._id)}
                      style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }}
                    >
                      Remove User
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
