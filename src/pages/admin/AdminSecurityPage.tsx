import { useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  ApiRequestError,
  fetchAdminAuditLogs,
  fetchAdminSecuritySettings,
  fetchAdminUsers,
  type AdminAuditLogsResponse,
  type AdminSecuritySettingsResponse,
  type AdminUsersResponse,
} from '../../services/api';
import { PageMeta } from '../../components/ui/PageMeta';

export function AdminSecurityPage() {
  const { hasPermission } = useAuth();
  const canViewUsers = hasPermission('users:read');
  const canManageSecurity = hasPermission('security:manage');
  const canViewAudit = hasPermission('audit:read');

  const [usersData, setUsersData] = useState<AdminUsersResponse | null>(null);
  const [securityData, setSecurityData] = useState<AdminSecuritySettingsResponse | null>(null);
  const [auditData, setAuditData] = useState<AdminAuditLogsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!canViewUsers && !canManageSecurity && !canViewAudit) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    Promise.all([
      canViewUsers ? fetchAdminUsers(controller.signal) : Promise.resolve(null),
      canManageSecurity ? fetchAdminSecuritySettings(controller.signal) : Promise.resolve(null),
      canViewAudit ? fetchAdminAuditLogs(controller.signal) : Promise.resolve(null),
    ])
      .then(([u, s, a]) => {
        setUsersData(u);
        setSecurityData(s);
        setAuditData(a);
        setError(null);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err instanceof ApiRequestError ? err.message : 'Unable to load security overview.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [canViewUsers, canManageSecurity, canViewAudit]);

  if (!canViewUsers && !canManageSecurity && !canViewAudit) {
    return (
      <div className="bg-white border border-border-cool rounded-sm p-8 max-w-xl space-y-3">
        <PageMeta title="Access Restricted" description="Restricted admin security page." />
        <div className="flex items-center gap-2 text-[#B42318]">
          <ShieldAlert className="w-5 h-5" aria-hidden="true" />
          <h1 className="font-display text-[26px] font-medium">Access Restricted</h1>
        </div>
        <p className="text-[14px] text-ink-muted">
          Security settings, administrator user records, and audit logs require Super Admin
          permissions. Server endpoints enforce this restriction independently.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageMeta
        title="Security, Users & Audit Logs"
        description="Super Admin security overview, admin accounts, and audit logs."
      />

      <div className="border-b border-border-cool pb-4 space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-brand">
          Settings
        </p>
        <h1 className="font-display text-[30px] font-medium text-forest">
          Security, Users & Audit Logs
        </h1>
        <p className="text-[14px] text-ink-muted">
          Read-only foundation view. User creation and policy editing workflows are scheduled for Phase 4.
        </p>
      </div>

      {error ? (
        <div role="alert" className="border border-[#B42318]/40 bg-[#FEF3F2] rounded-sm p-4 text-[13px] text-[#B42318]">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="bg-white border border-border-cool rounded-sm p-8 text-[14px] text-ink-muted">
          Loading security records…
        </div>
      ) : (
        <>
          {securityData ? (
            <section className="bg-white border border-border-cool rounded-sm p-6 space-y-3">
              <h2 className="font-display text-[22px] font-medium text-forest">
                Active Admin Sessions
              </h2>
              <p className="text-[14px] text-ink-muted">
                Currently active, unexpired, non-revoked database sessions:{' '}
                <strong className="text-forest tabular-nums">{securityData.activeSessionsCount}</strong>
              </p>
            </section>
          ) : null}

          {usersData ? (
            <section className="bg-white border border-border-cool rounded-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-border-cool">
                <h2 className="font-display text-[22px] font-medium text-forest">
                  Administrator Accounts
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead className="bg-surface-cool border-b border-border-cool text-ink-muted">
                    <tr>
                      <th className="px-6 py-3 font-semibold">Name</th>
                      <th className="px-6 py-3 font-semibold">Email</th>
                      <th className="px-6 py-3 font-semibold">Role</th>
                      <th className="px-6 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-cool">
                    {usersData.users.map((u) => (
                      <tr key={u.id}>
                        <td className="px-6 py-3 font-medium text-forest">{u.fullName}</td>
                        <td className="px-6 py-3 text-ink-muted">{u.email}</td>
                        <td className="px-6 py-3 text-forest">{u.role.name}</td>
                        <td className="px-6 py-3 text-ink-muted">{u.isActive ? 'Active' : 'Inactive'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          {auditData ? (
            <section className="bg-white border border-border-cool rounded-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-border-cool">
                <h2 className="font-display text-[22px] font-medium text-forest">
                  Recent Audit Events
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead className="bg-surface-cool border-b border-border-cool text-ink-muted">
                    <tr>
                      <th className="px-6 py-3 font-semibold">Action</th>
                      <th className="px-6 py-3 font-semibold">Summary</th>
                      <th className="px-6 py-3 font-semibold">Actor</th>
                      <th className="px-6 py-3 font-semibold">Time (UTC)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-cool">
                    {auditData.logs.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-5 text-ink-muted">
                          No audit events recorded yet.
                        </td>
                      </tr>
                    ) : (
                      auditData.logs.map((log) => (
                        <tr key={log.id}>
                          <td className="px-6 py-3 font-mono text-[12px] text-forest">{log.action}</td>
                          <td className="px-6 py-3 text-ink-muted">{log.summary}</td>
                          <td className="px-6 py-3 text-ink-muted">{log.actor?.email || 'Public / System'}</td>
                          <td className="px-6 py-3 text-ink-muted tabular-nums">
                            {new Date(log.createdAt).toISOString().replace('T', ' ').slice(0, 19)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}
