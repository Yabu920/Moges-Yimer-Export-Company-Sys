import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { adminChangePassword, ApiRequestError } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { TextInput } from '../../components/ui/FormField';
import { PageMeta } from '../../components/ui/PageMeta';

export function AdminAccountPage() {
  const { user, refreshSession } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setFieldErrors({});

    if (!currentPassword) {
      setFieldErrors({ currentPassword: 'Enter your current password.' });
      return;
    }
    if (newPassword.length < 12) {
      setFieldErrors({ newPassword: 'New password must be at least 12 characters.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setFieldErrors({ confirmPassword: 'Passwords do not match.' });
      return;
    }

    setSubmitting(true);
    try {
      const result = await adminChangePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setSuccessMessage(result.message);
      await refreshSession();
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setErrorMessage(err.message);
        if (err.fieldErrors) setFieldErrors(err.fieldErrors);
      } else {
        setErrorMessage('Unable to update password right now.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <PageMeta title="Account & Password" description="Manage your administrator account password." />

      <div className="border-b border-border-cool pb-4 space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-brand">
          Overview
        </p>
        <h1 className="font-display text-[30px] font-medium text-forest">Account & Password</h1>
        <p className="text-[14px] text-ink-muted">
          Signed in as {user?.email} ({user?.role.name}).
        </p>
      </div>

      <div className="bg-white border border-border-cool rounded-sm p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-[22px] font-medium text-forest">Change Password</h2>
          <p className="text-[13px] text-ink-muted">
            Updating your password immediately revokes all other active sessions for your account
            and rotates your current session token.
          </p>
        </div>

        {errorMessage ? (
          <div role="alert" className="border border-[#B42318]/40 bg-[#FEF3F2] rounded-sm p-3.5 text-[13px] text-[#B42318]">
            {errorMessage}
          </div>
        ) : null}

        {successMessage ? (
          <div role="status" className="border border-emerald-brand/40 bg-emerald-tint rounded-sm p-3.5 flex items-start gap-2.5 text-[13px] text-forest">
            <CheckCircle2 className="w-4 h-4 text-emerald-brand shrink-0 mt-0.5" aria-hidden="true" />
            <span>{successMessage}</span>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <TextInput
            id="current-password"
            type="password"
            autoComplete="current-password"
            label="Current Password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            error={fieldErrors.currentPassword}
          />
          <TextInput
            id="new-password"
            type="password"
            autoComplete="new-password"
            label="New Password (min 12 chars, upper, lower, number, symbol)"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            error={fieldErrors.newPassword}
          />
          <TextInput
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            label="Confirm New Password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={fieldErrors.confirmPassword}
          />

          <Button type="submit" variant="primary" size="md" disabled={submitting}>
            {submitting ? 'Updating Password…' : 'Update Password'}
          </Button>
        </form>
      </div>
    </div>
  );
}
