/**
 * Phase 0 Security Test Specification for AI Hub Admin RBAC Firestore Rules
 * Verifies the "Dirty Dozen" adversarial payloads against /admins/{adminId} and /adminAuditLogs/{logId}.
 */
export interface DirtyDozenCase {
  id: number;
  name: string;
  collection: 'admins' | 'adminAuditLogs';
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  actor: {
    authenticated: boolean;
    uid?: string;
    email?: string;
    emailVerified?: boolean;
  };
  docId?: string;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_SECURITY_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Admin Read',
    collection: 'admins',
    operation: 'get',
    actor: { authenticated: false },
    docId: 'ownerUid123',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified Email Spoof of Bootstrapped Owner',
    collection: 'admins',
    operation: 'create',
    actor: {
      authenticated: true,
      uid: 'spoofUid123',
      email: 'sathish00108@gmail.com',
      emailVerified: false,
    },
    docId: 'spoofUid123',
    payload: {
      uid: 'spoofUid123',
      email: 'sathish00108@gmail.com',
      displayName: 'Spoofer',
      role: 'owner',
      status: 'active',
      addedByUid: 'spoofUid123',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Self-Privilege Escalation by Regular User',
    collection: 'admins',
    operation: 'create',
    actor: {
      authenticated: true,
      uid: 'regularUser1',
      email: 'attacker@example.com',
      emailVerified: true,
    },
    docId: 'regularUser1',
    payload: {
      uid: 'regularUser1',
      email: 'attacker@example.com',
      displayName: 'Attacker',
      role: 'admin',
      status: 'active',
      addedByUid: 'regularUser1',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow Field Injection on Admin Create',
    collection: 'admins',
    operation: 'create',
    actor: {
      authenticated: true,
      uid: 'ownerUid123',
      email: 'sathish00108@gmail.com',
      emailVerified: true,
    },
    docId: 'coAdmin1',
    payload: {
      uid: 'coAdmin1',
      email: 'coadmin@example.com',
      displayName: 'Co-Admin',
      role: 'admin',
      status: 'active',
      addedByUid: 'ownerUid123',
      isSuperUser: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'UID Mismatch Identity Spoofing',
    collection: 'admins',
    operation: 'create',
    actor: {
      authenticated: true,
      uid: 'ownerUid123',
      email: 'sathish00108@gmail.com',
      emailVerified: true,
    },
    docId: 'coAdmin1',
    payload: {
      uid: 'differentUid999',
      email: 'coadmin@example.com',
      displayName: 'Co-Admin',
      role: 'admin',
      status: 'active',
      addedByUid: 'ownerUid123',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Co-Admin Attempting to Revoke Another Admin',
    collection: 'admins',
    operation: 'update',
    actor: {
      authenticated: true,
      uid: 'coAdmin1',
      email: 'coadmin@example.com',
      emailVerified: true,
    },
    docId: 'ownerUid123',
    payload: { status: 'revoked' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'ID Poisoning Attack with Invalid Characters',
    collection: 'admins',
    operation: 'create',
    actor: {
      authenticated: true,
      uid: 'ownerUid123',
      email: 'sathish00108@gmail.com',
      emailVerified: true,
    },
    docId: 'bad$id/../inject',
    payload: {
      uid: 'bad$id/../inject',
      email: 'evil@example.com',
      displayName: 'Poison',
      role: 'admin',
      status: 'active',
      addedByUid: 'ownerUid123',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'String Exhaustion / Denial of Wallet Payload',
    collection: 'admins',
    operation: 'create',
    actor: {
      authenticated: true,
      uid: 'ownerUid123',
      email: 'sathish00108@gmail.com',
      emailVerified: true,
    },
    docId: 'coAdmin2',
    payload: {
      uid: 'coAdmin2',
      email: 'coadmin2@example.com',
      displayName: 'A'.repeat(500),
      role: 'admin',
      status: 'active',
      addedByUid: 'ownerUid123',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Client-Forged Timestamp in Audit Log',
    collection: 'adminAuditLogs',
    operation: 'create',
    actor: {
      authenticated: true,
      uid: 'ownerUid123',
      email: 'sathish00108@gmail.com',
      emailVerified: true,
    },
    docId: 'log_forged_1',
    payload: {
      actorUid: 'ownerUid123',
      actorEmail: 'sathish00108@gmail.com',
      actorName: 'Owner',
      action: 'ADMIN_SIGN_IN',
      target: 'Owner Dashboard',
      createdAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Audit Log Deletion Attempt by Owner',
    collection: 'adminAuditLogs',
    operation: 'delete',
    actor: {
      authenticated: true,
      uid: 'ownerUid123',
      email: 'sathish00108@gmail.com',
      emailVerified: true,
    },
    docId: 'log_existing_1',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Audit Log Impersonation by Co-Admin',
    collection: 'adminAuditLogs',
    operation: 'create',
    actor: {
      authenticated: true,
      uid: 'coAdmin1',
      email: 'coadmin@example.com',
      emailVerified: true,
    },
    docId: 'log_spoof_2',
    payload: {
      actorUid: 'ownerUid123',
      actorEmail: 'sathish00108@gmail.com',
      actorName: 'Owner',
      action: 'ADMIN_SIGN_IN',
      target: 'Owner Dashboard',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Blanket PII List Scraping by Non-Owner',
    collection: 'admins',
    operation: 'list',
    actor: {
      authenticated: true,
      uid: 'regularUser1',
      email: 'user@example.com',
      emailVerified: true,
    },
    expected: 'PERMISSION_DENIED',
  },
];
