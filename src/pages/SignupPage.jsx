import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import FloatingInput from '../components/common/FloatingInput.jsx';

const INITIAL = {
  fullName: '',
  phoneNumber: '',
  email: '',
  password: '',
  company: '',
  isAgency: true,
};

export default function SignupPage() {
  const navigate = useNavigate();
  const { signup, isLoading } = useAuth();
  const [form, setForm] = useState(INITIAL);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleAgency = (val) =>
    setForm((prev) => ({ ...prev, isAgency: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await signup(form);
    if (result.success) navigate('/profile');
  };

  return (
    <div style={styles.screen}>
      <h1 style={styles.title}>
        Create your{'\n'}PopX account
      </h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <FloatingInput
          label="Full Name"
          name="fullName"
          placeholder="Marry Doe"
          value={form.fullName}
          onChange={handleChange}
          required
        />
        <FloatingInput
          label="Phone number"
          name="phoneNumber"
          type="tel"
          placeholder="Marry Doe"
          value={form.phoneNumber}
          onChange={handleChange}
          required
        />
        <FloatingInput
          label="Email address"
          name="email"
          type="email"
          placeholder="Marry Doe"
          value={form.email}
          onChange={handleChange}
          required
        />
        <FloatingInput
          label="Password"
          name="password"
          type="password"
          placeholder="Marry Doe"
          value={form.password}
          onChange={handleChange}
          required
        />
        <FloatingInput
          label="Company name"
          name="company"
          placeholder="Marry Doe"
          value={form.company}
          onChange={handleChange}
        />

        {/* Agency radio */}
        <div style={styles.radioGroup}>
          <p style={styles.radioLabel}>Are you an Agency?*</p>
          <div style={styles.radioRow}>
            <label style={styles.radioOption}>
              <input
                type="radio"
                name="isAgency"
                checked={form.isAgency === true}
                onChange={() => handleAgency(true)}
                style={styles.radioInput}
              />
              <span style={styles.radioText}>Yes</span>
            </label>
            <label style={styles.radioOption}>
              <input
                type="radio"
                name="isAgency"
                checked={form.isAgency === false}
                onChange={() => handleAgency(false)}
                style={styles.radioInput}
              />
              <span style={styles.radioText}>No</span>
            </label>
          </div>
        </div>

        {/* Spacer pushes button toward bottom */}
        <div style={{ flex: 1, minHeight: 32 }} />

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading}
        >
          {isLoading ? 'Creating account…' : 'Create Account'}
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
    overflowY: 'auto',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: '1.3',
    marginBottom: '28px',
    whiteSpace: 'pre-line',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  radioGroup: {
    marginBottom: 16,
    marginTop: 6,
  },
  radioLabel: {
    fontSize: '14px',
    color: '#333333',
    fontWeight: '500',
    marginBottom: 10,
  },
  radioRow: {
    display: 'flex',
    gap: 28,
    alignItems: 'center',
  },
  radioOption: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    cursor: 'pointer',
  },
  radioInput: {
    width: 18,
    height: 18,
    accentColor: '#6c3ce1',
    cursor: 'pointer',
  },
  radioText: {
    fontSize: '14px',
    color: '#333333',
  },
};
