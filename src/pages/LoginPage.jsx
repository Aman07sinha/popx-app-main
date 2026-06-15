import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import FloatingInput from '../components/common/FloatingInput.jsx';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(form.email, form.password);
    if (result.success) navigate('/profile');
  };

  return (
    <div style={styles.screen}>
      <h1 style={styles.title}>
        Signin to your{'\n'}PopX account
      </h1>
      <p style={styles.subtitle}>
        Lorem ipsum dolor sit amet,{'\n'}consectetur adipiscing elit,
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <FloatingInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter email address"
          value={form.email}
          onChange={handleChange}
          required
        />
        <FloatingInput
          label="Password"
          name="password"
          type="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className={`btn ${form.email && form.password ? 'btn-primary' : 'btn-grey'}`}
          disabled={isLoading}
          style={{ marginTop: 8 }}
        >
          {isLoading ? 'Logging in…' : 'Login'}
        </button>
      </form>
    </div>
  );
}

const styles = {
  screen: {
    flex: 1,
    padding: '44px 24px 32px',
    backgroundColor: '#ffffff',
    minHeight: '844px',
    display: 'flex',
    flexDirection: 'column',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: '1.3',
    marginBottom: '12px',
    whiteSpace: 'pre-line',
  },
  subtitle: {
    fontSize: '14px',
    color: '#888888',
    lineHeight: '1.6',
    marginBottom: '32px',
    whiteSpace: 'pre-line',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
};
