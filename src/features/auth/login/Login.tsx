import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../../core/services/auth';
import './Login.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(v: string): boolean {
  return v.length > 0 && EMAIL_RE.test(v);
}

export function Login() {
  const { isAuthenticated, isInitialized, signIn } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnUrl = searchParams.get('returnUrl') || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const emailValid = isValidEmail(email);
  const passwordValid = password.length > 0;
  const formValid = emailValid && passwordValid;

  const emailError = emailTouched && !emailValid;
  const passwordError = passwordTouched && !passwordValid;

  useEffect(() => {
    if (isInitialized && isAuthenticated) {
      navigate(returnUrl, { replace: true });
    }
  }, [isInitialized, isAuthenticated, navigate, returnUrl]);

  if (!isInitialized) {
    return (
      <div className="login">
        <div className="login-card">
          <p style={{ margin: 0 }}>Loading…</p>
        </div>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setEmailTouched(true);
    setPasswordTouched(true);
    if (!formValid) return;

    const { error } = await signIn(email, password);
    if (error) {
      setErrorMessage(error.message);
      return;
    }
    // Auth state will update (from signIn response and onAuthStateChange);
    // the useEffect below navigates when isAuthenticated becomes true.
  }

  return (
    <div className="login">
      <div className="login-card">
        <h1>Sign in</h1>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setEmailTouched(true)}
              autoComplete="email"
            />
            {emailError && <span className="error">Enter a valid email.</span>}
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setPasswordTouched(true)}
              autoComplete="current-password"
            />
            {passwordError && <span className="error">Password is required.</span>}
          </div>
          {errorMessage && <p className="error-msg">{errorMessage}</p>}
          <button type="submit" disabled={!formValid}>
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}
