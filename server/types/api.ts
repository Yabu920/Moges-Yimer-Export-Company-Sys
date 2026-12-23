export interface HealthResponse {
  status: 'ok';
  phase: number;
  service: string;
  timestamp: string;
}

export interface SystemStatusResponse {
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

export interface SafeAdminUserPayload {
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

export interface InquiryCreatedResponse {
  referenceNumber: string;
  status: 'NEW';
  submittedAt: string;
  type: 'contact' | 'sample' | 'quote';
}
