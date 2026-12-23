export interface ApiErrorEnvelope {
  error: {
    code: string;
    message: string;
    fieldErrors?: Record<string, string>;
    retryAfterSeconds?: number;
  };
}

export class ApiRequestError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fieldErrors?: Record<string, string>;

  constructor(status: number, code: string, message: string, fieldErrors?: Record<string, string>) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

export interface ApiHealthPayload {
  status: 'ok';
  phase: number;
  service: string;
  timestamp: string;
}

export interface ApiSystemStatusPayload {
  phase: number;
  phaseName: string;
  environment: string;
  database: {
    provider: 'postgresql';
    orm: 'prisma';
    configured: boolean;
    connected: boolean;
    note: string;
  };
  auth: {
    enabled: boolean;
    publicRegistration: false;
    note: string;
  };
  inquiries: {
    persistenceReady: boolean;
    emailDelivery: false;
    note: string;
  };
  cms: {
    enabled: boolean;
    foundationReady: boolean;
    note: string;
  };
  designPreview: {
    available: boolean;
    basePath: string;
    note: string;
  };
}

export interface AdminUserPayload {
  id: string;
  email: string;
  fullName: string;
  role: {
    key: string;
    name: string;
  };
  permissions: string[];
  mustChangePassword: boolean;
  lastLoginAt: string | null;
}

export interface InquiryCreatedPayload {
  referenceNumber: string;
  status: 'NEW';
  submittedAt: string;
  type: 'contact' | 'sample' | 'quote';
}

export interface AdminDashboardSummary {
  generatedAt: string;
  catalog: {
    coffeeProducts: number;
    coffeeOrigins: number;
    journalArticles: number;
    faqEntries: number;
    mediaAssets: number;
  };
  inquiries: {
    newContacts: number;
    newSamples: number;
    newQuotes: number;
    totalOpen: number;
  } | null;
  auditLogCount: number | null;
}

export interface AdminUsersResponse {
  users: Array<{
    id: string;
    email: string;
    fullName: string;
    isActive: boolean;
    lastLoginAt: string | null;
    createdAt: string;
    role: { key: string; name: string };
  }>;
}

export interface AdminSecuritySettingsResponse {
  settings: Array<{
    id: string;
    key: string;
    valueJson: Record<string, unknown>;
    description: string | null;
    updatedAt: string;
  }>;
  activeSessionsCount: number;
}

export interface AdminAuditLogsResponse {
  logs: Array<{
    id: string;
    action: string;
    resourceType: string;
    resourceId: string | null;
    summary: string;
    createdAt: string;
    actor: { email: string; fullName: string } | null;
  }>;
}

async function requestJson<T>(url: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (init.method && init.method !== 'GET' && init.method !== 'HEAD') {
    headers.set('X-Requested-With', 'XMLHttpRequest');
  }

  const response = await fetch(url, {
    ...init,
    credentials: 'same-origin',
    headers,
  });

  const text = await response.text();
  let data: unknown = null;
  if (text.length > 0) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const errObj = (data as ApiErrorEnvelope | null)?.error;
    throw new ApiRequestError(
      response.status,
      errObj?.code || `HTTP_${response.status}`,
      errObj?.message || `Request failed with status ${response.status}.`,
      errObj?.fieldErrors
    );
  }

  return data as T;
}

export function fetchApiHealth(signal?: AbortSignal): Promise<ApiHealthPayload> {
  return requestJson<ApiHealthPayload>('/api/health', { method: 'GET', signal });
}

export function fetchSystemStatus(signal?: AbortSignal): Promise<ApiSystemStatusPayload> {
  return requestJson<ApiSystemStatusPayload>('/api/status', { method: 'GET', signal });
}

export function submitContactInquiry(payload: Record<string, unknown>): Promise<InquiryCreatedPayload> {
  return requestJson<InquiryCreatedPayload>('/api/v1/inquiries/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function submitSampleRequest(payload: Record<string, unknown>): Promise<InquiryCreatedPayload> {
  return requestJson<InquiryCreatedPayload>('/api/v1/inquiries/sample', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function submitBulkQuoteRequest(payload: Record<string, unknown>): Promise<InquiryCreatedPayload> {
  return requestJson<InquiryCreatedPayload>('/api/v1/inquiries/quote', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function adminLogin(email: string, password: string): Promise<{ user: AdminUserPayload }> {
  return requestJson<{ user: AdminUserPayload }>('/api/v1/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function adminLogout(): Promise<{ success: boolean }> {
  return requestJson<{ success: boolean }>('/api/v1/admin/auth/logout', { method: 'POST' });
}

export function fetchCurrentAdmin(signal?: AbortSignal): Promise<{ user: AdminUserPayload }> {
  return requestJson<{ user: AdminUserPayload }>('/api/v1/admin/auth/me', { method: 'GET', signal });
}

export function adminChangePassword(
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; message: string }> {
  return requestJson<{ success: boolean; message: string }>('/api/v1/admin/auth/change-password', {
    method: 'POST',
    body: JSON.stringify({ currentPassword, newPassword }),
  });
}

export function fetchAdminDashboardSummary(signal?: AbortSignal): Promise<AdminDashboardSummary> {
  return requestJson<AdminDashboardSummary>('/api/v1/admin/dashboard/summary', { method: 'GET', signal });
}

export function fetchAdminUsers(signal?: AbortSignal): Promise<AdminUsersResponse> {
  return requestJson<AdminUsersResponse>('/api/v1/admin/users', { method: 'GET', signal });
}

export function fetchAdminSecuritySettings(signal?: AbortSignal): Promise<AdminSecuritySettingsResponse> {
  return requestJson<AdminSecuritySettingsResponse>('/api/v1/admin/security/settings', {
    method: 'GET',
    signal,
  });
}

export function fetchAdminAuditLogs(signal?: AbortSignal): Promise<AdminAuditLogsResponse> {
  return requestJson<AdminAuditLogsResponse>('/api/v1/admin/audit-logs', { method: 'GET', signal });
}
