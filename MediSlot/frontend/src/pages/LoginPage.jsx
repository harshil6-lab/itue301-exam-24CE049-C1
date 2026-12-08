import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Eye,
  EyeOff,
  HeartPulse,
  ShieldCheck,
} from 'lucide-react';
import { api, message } from '../api';
import { useAuth } from '../AuthContext';

export default function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [register, setRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  if (auth.token) {
    return <Navigate to={auth.role === 'doctor' ? '/doctor' : '/book'} replace />;
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');

    try {
      if (register) await api.post('/auth/register', form);
      const { data } = await api.post('/auth/login', {
        email: form.email,
        password: form.password,
      });
      auth.login(data);
      navigate(data.user.role === 'doctor' ? '/doctor' : '/book');
    } catch (requestError) {
      setError(message(requestError));
    } finally {
      setBusy(false);
    }
  }

  const fields = register
    ? [
        { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name', placeholder: 'Your full name' },
        { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
        { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', placeholder: 'Your phone number' },
        { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password', placeholder: 'Create a password' },
      ]
    : [
        { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
        { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password', placeholder: 'Enter your password' },
      ];

  return (
    <main className='login-layout'>
      <section className='login-hero' aria-labelledby='auth-promise'>
        <span className='eyebrow light'>
          <HeartPulse size={18} aria-hidden='true' />
          YOUR HEALTH, SIMPLIFIED
        </span>
        <h1 id='auth-promise'>Care that fits<br />your schedule.</h1>
        <p>Book specialist consultations, manage your visits and stay informed at every step.</p>
        <div className='auth-benefits'>
          <div className='hero-feature'>
            <CalendarCheck size={20} aria-hidden='true' />
            <span>Easy appointment booking</span>
          </div>
          <div className='hero-feature'>
            <ShieldCheck size={20} aria-hidden='true' />
            <span>A secure patient experience</span>
          </div>
        </div>
        <div className='hero-footer'>MEDISLOT <span aria-hidden='true'>/</span> CLINIC APPOINTMENTS</div>
      </section>

      <section className='login-form' aria-labelledby='auth-heading'>
        <span className='eyebrow'>PATIENT &amp; CLINIC PORTAL</span>
        <h2 id='auth-heading'>{register ? 'Create your account' : 'Welcome back'}</h2>
        <p className='muted'>
          {register
            ? 'Start managing your healthcare.'
            : 'Sign in to manage your appointments.'}
        </p>

        <form onSubmit={submit} aria-busy={busy}>
          {fields.map(({ name, label, type, autoComplete, placeholder }) => (
            <label key={name} htmlFor={`auth-${name}`}>
              {label}
              {name === 'password' ? (
                <span className='password-input-wrap'>
                  <input
                    id={`auth-${name}`}
                    name={name}
                    required
                    type={showPassword ? 'text' : type}
                    autoComplete={autoComplete}
                    value={form[name]}
                    onChange={event => setForm({ ...form, [name]: event.target.value })}
                    placeholder={placeholder}
                    aria-describedby={error ? 'auth-error' : undefined}
                  />
                  <button
                    className='password-toggle'
                    type='button'
                    onClick={() => setShowPassword(visible => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    aria-controls={`auth-${name}`}
                  >
                    {showPassword
                      ? <EyeOff size={18} aria-hidden='true' />
                      : <Eye size={18} aria-hidden='true' />}
                  </button>
                </span>
              ) : (
                <input
                  id={`auth-${name}`}
                  name={name}
                  required
                  type={type}
                  autoComplete={autoComplete}
                  value={form[name]}
                  onChange={event => setForm({ ...form, [name]: event.target.value })}
                  placeholder={placeholder}
                  aria-describedby={error ? 'auth-error' : undefined}
                />
              )}
            </label>
          ))}

          {error && (
            <div id='auth-error' role='alert' aria-live='polite' className='error'>
              {error}
            </div>
          )}

          <button className='primary full auth-submit' type='submit' disabled={busy}>
            {busy && <span className='loading-spinner' aria-hidden='true' />}
            {busy
              ? (register ? 'Creating account…' : 'Signing in…')
              : (register ? 'Create account' : 'Sign in')}
            {!busy && <ArrowRight size={18} aria-hidden='true' />}
          </button>
        </form>

        <p className='muted auth-form-footer'>
          {register ? 'Already registered?' : 'New to MediSlot?'}
          {' '}
          <button
            className='text-button'
            type='button'
            onClick={() => {
              setRegister(!register);
              setError('');
              setShowPassword(false);
            }}
          >
            {register ? 'Sign in' : 'Create account'}
          </button>
        </p>
      </section>
    </main>
  );
}
