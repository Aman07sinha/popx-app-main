import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.screen}>
      {/* ── Empty grey hero area (matches design) ── */}
      <div style={styles.heroArea} />

      {/* ── Content area ── */}
      <div style={styles.content}>
        <h1 style={styles.title}>Welcome to PopX</h1>
        <p style={styles.subtitle}>
          Lorem ipsum dolor sit amet,{'\n'}consectetur adipiscing elit,
        </p>

        <button
          className="btn btn-primary"
          onClick={() => navigate('/signup')}
          style={{ marginBottom: 12 }}
        >
          Create Account
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  screen: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    minHeight: '844px',
  },
  heroArea: {
    width: '100%',
    height: '370px',
    backgroundColor: '#f5f5f5',
    flexShrink: 0,
  },
  content: {
    flex: 1,
    padding: '28px 24px 36px',
    display: 'flex',
    flexDirection: 'column',
  },
  title: {
    fontSize: '26px',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '10px',
    lineHeight: '1.3',
  },
  subtitle: {
    fontSize: '14px',
    color: '#888888',
    lineHeight: '1.6',
    marginBottom: '28px',
    whiteSpace: 'pre-line',
  },
};
