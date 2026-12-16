import { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

export default function Profile() {
  const { user, refreshUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [mySkills, setMySkills] = useState([]);

  const [newSkill, setNewSkill] = useState({
    title: '',
    category: 'Web Development',
    description: '',
    level: 'Intermediate',
    credits: 2
  });
  const [certificate, setCertificate] = useState(null);

  const loadProfileData = async () => {
    await refreshUser();
    try {
      const { data } = await api.get('/skills/my');
      setMySkills(data.skills || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadProfileData();
  }, []);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setBio(user.bio || '');
    }
  }, [user]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await api.put('/auth/me', { name, bio });
      await refreshUser();
      alert('Profile updated!');
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!newSkill.title) return alert('Please enter a skill title');
    if (!certificate) return alert('Please upload your certificate or proof document');

    try {
      const formData = new FormData();
      formData.append('title', newSkill.title);
      formData.append('category', newSkill.category);
      formData.append('description', newSkill.description);
      formData.append('level', newSkill.level);
      formData.append('credits', newSkill.credits);
      formData.append('certificate', certificate);

      await api.post('/skills', formData);
      setNewSkill({ title: '', category: 'Web Development', description: '', level: 'Intermediate', credits: 2 });
      setCertificate(null);
      e.target.reset();
      loadProfileData();
      alert('Skill published with certificate!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add skill');
    }
  };

  const handleDeleteSkill = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    await api.delete(`/skills/${id}`);
    loadProfileData();
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '28px 20px 56px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.75rem', color: '#0f172a' }}>My Profile</h1>
        <p style={{ color: '#475569', fontSize: '0.95rem' }}>
          Manage your account details and upload skills with your certificates
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '22px' }}>
        <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '22px' }}>
          <h2 style={{ fontSize: '1.15rem', marginBottom: '16px', color: '#0f172a' }}>Account Details</h2>
          <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>Full Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>Email</label>
              <input
                value={user?.email || ''}
                disabled
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#f8fafc' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>About / Bio</label>
              <textarea
                rows="3"
                placeholder="Write a short intro about your skills or background..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
              />
            </div>
            <div style={{ background: '#ecfdf5', padding: '10px 14px', borderRadius: '8px', color: '#065f46', fontWeight: 600, fontSize: '0.92rem' }}>
              Available Balance: {user?.credits ?? 10} Credits
            </div>
            <button
              type="submit"
              style={{ padding: '11px', border: 'none', borderRadius: '8px', background: '#059669', color: '#ffffff', fontWeight: 600, cursor: 'pointer' }}
            >
              Save Profile
            </button>
          </form>
        </div>

        <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '22px' }}>
          <h2 style={{ fontSize: '1.15rem', marginBottom: '16px', color: '#0f172a' }}>Add a Skill to Teach</h2>
          <form onSubmit={handleAddSkill} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input
              placeholder="Skill Title (e.g. React.js, Java DSA, UI Design)"
              value={newSkill.title}
              onChange={(e) => setNewSkill({ ...newSkill, title: e.target.value })}
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
              required
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <select
                value={newSkill.category}
                onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                style={{ padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
              >
                <option>Web Development</option>
                <option>Programming & DSA</option>
                <option>Database & Cloud</option>
                <option>Design & UI</option>
                <option>Other</option>
              </select>
              <select
                value={newSkill.level}
                onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
                style={{ padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Expert</option>
              </select>
            </div>
            <select
              value={newSkill.credits}
              onChange={(e) => setNewSkill({ ...newSkill, credits: e.target.value })}
              style={{ padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
            >
              <option value={1}>1 Credit per session</option>
              <option value={2}>2 Credits per session</option>
              <option value={3}>3 Credits per session</option>
            </select>
            <input
              placeholder="Short description of what you will teach"
              value={newSkill.description}
              onChange={(e) => setNewSkill({ ...newSkill, description: e.target.value })}
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
            />
            <div>
              <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '4px', color: '#334155' }}>
                Upload Certificate / Work Proof (PDF, JPG, PNG)
              </label>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setCertificate(e.target.files[0])}
                required
                style={{ width: '100%', padding: '8px', border: '1px solid #cbd5e1', borderRadius: '8px' }}
              />
            </div>
            <button
              type="submit"
              style={{ padding: '11px', border: 'none', borderRadius: '8px', background: '#059669', color: '#ffffff', fontWeight: 600, cursor: 'pointer' }}
            >
              Publish Skill
            </button>
          </form>
        </div>
      </div>

      <div style={{ marginTop: '32px' }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '14px', color: '#0f172a' }}>
          My Listed Skills ({mySkills.length})
        </h2>
        {mySkills.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '0.94rem' }}>You haven&apos;t posted any skills yet.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {mySkills.map((s) => (
              <div key={s._id} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#059669' }}>{s.category}</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{s.credits} Credits</span>
                </div>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>{s.title}</h3>
                <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: '12px' }}>{s.description}</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <a
                    href={`http://localhost:5000/uploads/${s.certificate}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ flex: 1, textAlign: 'center', padding: '7px', borderRadius: '6px', background: '#f1f5f9', color: '#1e293b', textDecoration: 'none', fontSize: '0.84rem', fontWeight: 600 }}
                  >
                    Certificate
                  </a>
                  <button
                    onClick={() => handleDeleteSkill(s._id)}
                    style={{ padding: '7px 12px', borderRadius: '6px', border: 'none', background: '#fee2e2', color: '#b91c1c', fontSize: '0.84rem', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
