import { useEffect, useState, type FormEvent } from 'react';
import { AlertTriangle, Lock } from 'lucide-react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ApiRequestError, fetchSystemStatus } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { TextInput } from '../../components/ui/FormField';
import { PageMeta } from '../../components/ui/PageMeta';
import { SITE_CONFIG } from '../../config/site';

export function AdminLoginPage() {
  const { user, login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destination = (location.state as { from?: string } | null)?.from || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [dbReady, setDbReady] = useState<boolean | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchSystemStatus(controller.signal)
      .then((status) => setDbReady(status.database.configured && status.database.connected))
      .catch(() => setDbReady(null));
    return () => controller.abort();
  }, []);

  if (!loading && user) {
    return <Navigate to={destination} replace />;
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login(trimmedEmail, password);
      navigate(destination, { replace: true });
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage('Unable to reach the authentication service. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-cool flex flex-col items-center justify-center p-4 sm:p-6">
      <PageMeta
        title="Admin Sign In"
        description="Authorized administrator sign-in for Moges Yimer Beyene Coffee Exporter."
      />

      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="w-11 h-11 rounded-sm bg-forest text-white flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5 text-[#7CD4B0]" aria-hidden="true" />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-brand">
            {SITE_CONFIG.brandFullName}
          </p>
          <h1 className="font-display text-[32px] leading-[1.15] font-medium text-forest">
            Admin Console Sign In
          </h1>
          <p className="text-[14px] text-ink-muted">
            Restricted access. Public administrator registration is disabled.
          </p>
        </div>

        <div className="bg-white border border-border-cool rounded-sm p-6 sm:p-8 space-y-5">
          {dbReady === false ? (
            <div
              role="note"
              className="border border-gold-accent/70 bg-surface-cool rounded-sm p-4 flex items-start gap-3"
            >
              <AlertTriangle className="w-4 h-4 text-gold-ink shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-[12px] leading-[1.55] text-ink-muted space-y-1">
                <p className="font-semibold text-forest">PostgreSQL database not connected</p>
                <p>
                  Configure <code className="font-mono text-forest">DATABASE_URL</code>, apply Prisma
                  migrations, and run <code className="font-mono text-forest">npm run admin:create</code>{' '}
                  before signing in.
                </p>
              </div>
            </div>
          ) : null}

          {errorMessage ? (
            <div
              role="alert"
              className="border border-[#B42318]/40 bg-[#FEF3F2] rounded-sm p-3.5 text-[13px] text-[#B42318]"
            >
              {errorMessage}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <TextInput
              id="admin-email"
              type="email"
              autoComplete="email"
              label="Administrator Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@company.com"
            />

            <TextInput
              id="admin-password"
              type="password"
              autoComplete="current-password"
              label="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full"
                disabled={submitting}
              >
                {submitting ? 'Signing in…' : 'Sign In'}
              </Button>
            </div>
          </form>
        </div>

        <p className="text-center text-[13px] text-ink-muted">
          <Link to="/" className="text-forest font-semibold hover:text-emerald-brand transition-colors">
            ← Return to Public Website
          </Link>
        </p>
      </div>
    </div>
  );
}
