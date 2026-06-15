import { useAuth } from '../context/AuthContext.jsx';

/* Inline SVG camera icon for the avatar badge */
function CameraIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="#ffffff"
    >
      <path d="M12 15.2A3.2 3.2 0 0 1 8.8 12 3.2 3.2 0 0 1 12 8.8 3.2 3.2 0 0 1 15.2 12 3.2 3.2 0 0 1 12 15.2M20 4h-3.17L15 2H9L7.17 4H4A2 2 0 0 0 2 6v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m-8 13a5 5 0 0 1-5-5 5 5 0 0 1 5-5 5 5 0 0 1 5 5 5 5 0 0 1-5 5z" />
    </svg>
  );
}

export default function ProfilePage() {
  const { user } = useAuth();

  const displayName = user?.fullName || 'Marry Doe';
  const displayEmail = user?.email || 'Marry@Gmail.Com';
  const avatarUrl = user?.avatarUrl || '/assets/avatar.png';

  return (
    <div style={styles.screen}>
      {/* ── Top header bar ── */}
      <div style={styles.headerBar}>
        <span style={styles.headerTitle}>Account Settings</span>
      </div>

      {/* ── User info section ── */}
      <div style={styles.infoSection}>
        {/* Avatar row */}
        <div style={styles.avatarRow}>
          <div style={styles.avatarWrapper}>
            <img src={avatarUrl} alt={displayName} style={styles.avatarImage} />
            {/* Camera badge */}
            <div style={styles.cameraBadge}>
              <CameraIcon />
            </div>
          </div>

          <div style={styles.userDetails}>
            <p style={styles.userName}>{displayName}</p>
            <p style={styles.userEmail}>{displayEmail}</p>
          </div>
        </div>

        {/* Bio paragraph */}
        <p style={styles.bio}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>

      {/* ── Dashed separator ── */}
      <div style={styles.dashedLine} />

      {/* ── Empty content area (matches the design's grey block) ── */}
      <div style={styles.emptyBlock} />

      {/* ── Bottom dashed separator ── */}
      <div style={styles.dashedLine} />
    </div>
  );
}

const styles = {
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
    minHeight: '844px',
    display: 'flex',
    flexDirection: 'column',
  },
  /* Header */
  headerBar: {
    padding: '18px 20px',
    borderBottom: '1px solid #eeeeee',
    backgroundColor: '#ffffff',
  },
  headerTitle: {
    fontSize: '17px',
    fontWeight: '600',
    color: '#1a1a1a',
  },
  /* User info */
  infoSection: {
    padding: '20px 20px 18px',
    borderBottom: '1px dashed #cccccc',
  },
  avatarRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  avatarWrapper: {
    position: 'relative',
    flexShrink: 0,
  },
  avatarImage: {
    width: 68,
    height: 68,
    borderRadius: '50%',
    objectFit: 'cover',
    display: 'block',
    backgroundColor: '#c0b4e8',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 22,
    height: 22,
    borderRadius: '50%',
    backgroundColor: '#6c3ce1',
    border: '2px solid #ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
  },
  userName: {
    fontSize: '15px',
    fontWeight: '700',
    color: '#1a1a1a',
  },
  userEmail: {
    fontSize: '13px',
    color: '#666666',
  },
  bio: {
    fontSize: '13px',
    color: '#555555',
    lineHeight: '1.65',
  },
  /* Dividers */
  dashedLine: {
    borderTop: '1px dashed #cccccc',
    margin: '0 0',
  },
  /* Empty grey block below divider */
  emptyBlock: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
};
