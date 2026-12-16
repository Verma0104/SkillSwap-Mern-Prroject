export default function SkillCard({
  skill,
  onRequest,
  currentUserId,
  isSending = false,
  alreadyRequested = false,
  isGuest = false
}) {
  const avgRating =
    skill.ratingCount > 0
      ? `${(skill.ratingSum / skill.ratingCount).toFixed(1)} ★ (${skill.ratingCount})`
      : 'New';

  const isOwner = String(skill.user?._id || skill.user) === String(currentUserId);
  const certUrl = `http://localhost:5000/uploads/${skill.certificate}`;

  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '18px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '12px',
        boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)'
      }}
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span
            style={{
              background: '#ecfdf5',
              color: '#065f46',
              padding: '3px 10px',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 600
            }}
          >
            {skill.category || 'Skill'}
          </span>
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#475569' }}>{avgRating}</span>
        </div>

        <h3 style={{ fontSize: '1.12rem', color: '#0f172a', marginBottom: '6px' }}>{skill.title}</h3>
        <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.45, marginBottom: '10px' }}>
          {skill.description || 'Peer-to-peer skill learning session.'}
        </p>
        <p style={{ fontSize: '0.85rem', color: '#334155' }}>
          <b>Mentor:</b> {skill.user?.name || 'Peer'} • <b>Level:</b> {skill.level}
        </p>
        <p style={{ fontSize: '0.85rem', color: '#059669', fontWeight: 600, marginTop: '4px' }}>
          Session Cost: {skill.credits || 2} Credits
        </p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
        <a
          href={certUrl}
          target="_blank"
          rel="noreferrer"
          style={{
            flex: 1,
            textAlign: 'center',
            padding: '9px 10px',
            borderRadius: '8px',
            background: '#f1f5f9',
            color: '#1e293b',
            textDecoration: 'none',
            fontSize: '0.86rem',
            fontWeight: 600,
            border: '1px solid #cbd5e1'
          }}
        >
          View Certificate
        </a>

        {isGuest ? (
          <button
            onClick={() => onRequest(skill)}
            style={{
              flex: 1,
              background: '#059669',
              color: '#ffffff',
              border: 'none',
              padding: '9px 10px',
              borderRadius: '8px',
              fontSize: '0.86rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Login to Book
          </button>
        ) : (
          !isOwner && (
            <button
              onClick={() => onRequest(skill)}
              disabled={isSending || alreadyRequested}
              style={{
                flex: 1,
                background: alreadyRequested ? '#ecfdf5' : isSending ? '#0d9488' : '#059669',
                color: alreadyRequested ? '#065f46' : '#ffffff',
                border: alreadyRequested ? '1px solid #6ee7b7' : 'none',
                padding: '9px 10px',
                borderRadius: '8px',
                fontSize: '0.86rem',
                fontWeight: 600,
                cursor: isSending || alreadyRequested ? 'not-allowed' : 'pointer'
              }}
            >
              {isSending
                ? 'Sending...'
                : alreadyRequested
                ? '✓ Request Sent'
                : `Request (${skill.credits || 2} Credits)`}
            </button>
          )
        )}
      </div>
    </div>
  );
}