import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  BLUEPRINT_CONSTRAINTS,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  OWNER_EMAIL,
} from '../lib/firebase';

export type AdminRole = 'owner' | 'admin';
export type AdminStatus = 'active' | 'revoked';
export type AuditAction =
  | 'ADMIN_SIGN_IN'
  | 'ADMIN_SIGN_OUT'
  | 'ADMIN_GRANTED'
  | 'ADMIN_REVOKED'
  | 'ADMIN_REACTIVATED'
  | 'ADMIN_DELETED';

export interface AdminRecord {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: AdminRole;
  status: AdminStatus;
  addedByUid: string;
  createdAtMs?: number;
  updatedAtMs?: number;
}

export interface AdminAuditLogRecord {
  id: string;
  actorUid: string;
  actorEmail: string;
  actorName: string;
  action: AuditAction;
  target: string;
  createdAtMs: number;
}

interface AdminAuthContextValue {
  authReady: boolean;
  user: User | null;
  isAuthorizedAdmin: boolean;
  isOwner: boolean;
  adminRole: AdminRole | null;
  adminProfile: AdminRecord | null;
  authLoading: boolean;
  authError: string | null;
  adminTeam: AdminRecord[];
  auditLogs: AdminAuditLogRecord[];
  signInWithGoogle: () => Promise<{ authorized: boolean; error?: string }>;
  signOutAdmin: () => Promise<void>;
  grantCoAdmin: (input: { uid: string; email: string; displayName: string }) => Promise<void>;
  toggleCoAdminStatus: (target: AdminRecord) => Promise<void>;
  deleteCoAdmin: (target: AdminRecord) => Promise<void>;
  clearAuthError: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

function sanitizeString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function toTimestampMs(ts: unknown): number {
  if (ts instanceof Timestamp) return ts.toMillis();
  return Date.now();
}

function isBootstrappedOwnerUser(user: User | null): boolean {
  return Boolean(
    user &&
      user.emailVerified &&
      user.email &&
      user.email.toLowerCase() === OWNER_EMAIL.toLowerCase()
  );
}

function mapAdminDoc(data: Record<string, unknown>, fallbackUid: string): AdminRecord {
  return {
    uid: typeof data.uid === 'string' ? data.uid : fallbackUid,
    email: typeof data.email === 'string' ? data.email : '',
    displayName: typeof data.displayName === 'string' ? data.displayName : 'Admin User',
    photoURL: typeof data.photoURL === 'string' && data.photoURL ? data.photoURL : undefined,
    role: data.role === 'owner' ? 'owner' : 'admin',
    status: data.status === 'revoked' ? 'revoked' : 'active',
    addedByUid: typeof data.addedByUid === 'string' ? data.addedByUid : fallbackUid,
    createdAtMs: data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : undefined,
    updatedAtMs: data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : undefined,
  };
}

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [adminProfile, setAdminProfile] = useState<AdminRecord | null>(null);
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [adminTeam, setAdminTeam] = useState<AdminRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLogRecord[]>([]);
  const inFlightSyncRef = useRef<Map<string, Promise<AdminRecord | null>>>(new Map());

  const writeAuditLog = useCallback(
    async (actor: User, action: AuditAction, target: string) => {
      if (!actor.email || !actor.emailVerified) return;
      const logId = `log_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const path = `adminAuditLogs/${logId}`;
      try {
        await setDoc(doc(db, 'adminAuditLogs', logId), {
          actorUid: sanitizeString(actor.uid, BLUEPRINT_CONSTRAINTS.maxIdLength),
          actorEmail: sanitizeString(actor.email.toLowerCase(), BLUEPRINT_CONSTRAINTS.maxEmailLength),
          actorName: sanitizeString(
            actor.displayName || actor.email.split('@')[0] || 'Admin',
            BLUEPRINT_CONSTRAINTS.maxDisplayNameLength
          ),
          action,
          target: sanitizeString(target, BLUEPRINT_CONSTRAINTS.maxTargetLength),
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    []
  );

  // Single-flight Firestore profile sync per UID to prevent concurrent create/update races
  const syncAdminProfileOnce = useCallback(async (firebaseUser: User): Promise<AdminRecord | null> => {
    if (!firebaseUser.email || !firebaseUser.emailVerified) {
      return null;
    }

    const existingPromise = inFlightSyncRef.current.get(firebaseUser.uid);
    if (existingPromise) {
      return existingPromise;
    }

    const syncTask = (async (): Promise<AdminRecord | null> => {
      const ownerMatch = isBootstrappedOwnerUser(firebaseUser);
      const adminDocPath = `admins/${firebaseUser.uid}`;
      const adminRef = doc(db, 'admins', firebaseUser.uid);

      let existingSnap;
      try {
        existingSnap = await getDoc(adminRef);
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, adminDocPath);
      }

      const cleanDisplayName = sanitizeString(
        firebaseUser.displayName || firebaseUser.email!.split('@')[0] || 'Admin',
        BLUEPRINT_CONSTRAINTS.maxDisplayNameLength
      );
      const cleanEmail = sanitizeString(
        firebaseUser.email!.toLowerCase(),
        BLUEPRINT_CONSTRAINTS.maxEmailLength
      );
      const cleanPhoto = firebaseUser.photoURL
        ? sanitizeString(firebaseUser.photoURL, BLUEPRINT_CONSTRAINTS.maxPhotoUrlLength)
        : '';

      if (ownerMatch) {
        if (!existingSnap.exists()) {
          const payload: Record<string, unknown> = {
            uid: firebaseUser.uid,
            email: cleanEmail,
            displayName: cleanDisplayName,
            role: 'owner',
            status: 'active',
            addedByUid: firebaseUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (cleanPhoto) payload.photoURL = cleanPhoto;

          try {
            await setDoc(adminRef, payload);
          } catch (err) {
            handleFirestoreError(err, OperationType.CREATE, adminDocPath);
          }
        } else {
          const updatePayload: Record<string, unknown> = {
            displayName: cleanDisplayName,
            email: cleanEmail,
            updatedAt: serverTimestamp(),
          };
          if (cleanPhoto) updatePayload.photoURL = cleanPhoto;

          try {
            await updateDoc(adminRef, updatePayload);
          } catch (err) {
            handleFirestoreError(err, OperationType.UPDATE, adminDocPath);
          }
        }

        return {
          uid: firebaseUser.uid,
          email: cleanEmail,
          displayName: cleanDisplayName,
          photoURL: cleanPhoto || undefined,
          role: 'owner',
          status: 'active',
          addedByUid: firebaseUser.uid,
        };
      }

      // Non-owner user: verify trusted Firestore /admins/{uid} document
      if (!existingSnap.exists()) {
        return null;
      }

      const record = mapAdminDoc(existingSnap.data() as Record<string, unknown>, firebaseUser.uid);
      if (record.status !== 'active') {
        return null;
      }

      // Refresh co-admin display name / photo on login
      const coAdminUpdate: Record<string, unknown> = {
        displayName: cleanDisplayName,
        updatedAt: serverTimestamp(),
      };
      if (cleanPhoto) coAdminUpdate.photoURL = cleanPhoto;

      try {
        await updateDoc(adminRef, coAdminUpdate);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, adminDocPath);
      }

      return {
        ...record,
        displayName: cleanDisplayName,
        photoURL: cleanPhoto || record.photoURL,
      };
    })();

    inFlightSyncRef.current.set(firebaseUser.uid, syncTask);
    try {
      return await syncTask;
    } finally {
      inFlightSyncRef.current.delete(firebaseUser.uid);
    }
  }, []);

  // Verify user authorization against bootstrapped owner & /admins/{uid}
  const verifyAndSyncAdmin = useCallback(
    async (firebaseUser: User, recordSignInEvent: boolean): Promise<AdminRecord | null> => {
      const record = await syncAdminProfileOnce(firebaseUser);
      if (record && recordSignInEvent) {
        await writeAuditLog(
          firebaseUser,
          'ADMIN_SIGN_IN',
          record.role === 'owner' ? 'Owner Admin Dashboard' : 'Co-Admin Dashboard Session'
        );
      }
      return record;
    },
    [syncAdminProfileOnce, writeAuditLog]
  );

  // Listen to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setAdminProfile(null);
        setAdminRole(null);
        setAdminTeam([]);
        setAuditLogs([]);
        setAuthReady(true);
        return;
      }

      try {
        const verified = await verifyAndSyncAdmin(nextUser, false);
        if (verified) {
          setAdminProfile(verified);
          setAdminRole(verified.role);
        } else {
          setAdminProfile(null);
          setAdminRole(null);
        }
      } catch (err) {
        console.error('Admin verification failed:', err);
        setAdminProfile(null);
        setAdminRole(null);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, [verifyAndSyncAdmin]);

  const isAuthorizedAdmin = Boolean(user && adminRole && adminProfile?.status === 'active');
  const isOwner = Boolean(isAuthorizedAdmin && isBootstrappedOwnerUser(user));

  // Subscribe to Firestore admins + auditLogs ONLY when auth is ready & admin is authorized
  useEffect(() => {
    if (!authReady || !user || !isAuthorizedAdmin) {
      setAdminTeam([]);
      setAuditLogs([]);
      return;
    }

    const adminsQuery = isOwner
      ? collection(db, 'admins')
      : query(collection(db, 'admins'), where('uid', '==', user.uid));

    const unsubAdmins = onSnapshot(
      adminsQuery,
      (snapshot) => {
        const rows = snapshot.docs
          .map((d) => mapAdminDoc(d.data() as Record<string, unknown>, d.id))
          .sort((a, b) => {
            if (a.role === 'owner' && b.role !== 'owner') return -1;
            if (b.role === 'owner' && a.role !== 'owner') return 1;
            return (b.updatedAtMs || 0) - (a.updatedAtMs || 0);
          });
        setAdminTeam(rows);

        // Enforce real-time revocation if co-admin is suspended or deleted
        if (!isOwner) {
          const selfDoc = rows.find((r) => r.uid === user.uid);
          if (!selfDoc || selfDoc.status !== 'active') {
            setAdminProfile(null);
            setAdminRole(null);
          }
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'admins');
      }
    );

    const logsQuery = isOwner
      ? query(collection(db, 'adminAuditLogs'), orderBy('createdAt', 'desc'), limit(40))
      : query(collection(db, 'adminAuditLogs'), where('actorUid', '==', user.uid), limit(40));

    const unsubLogs = onSnapshot(
      logsQuery,
      (snapshot) => {
        const rows: AdminAuditLogRecord[] = snapshot.docs
          .map((d) => {
            const data = d.data() as Record<string, unknown>;
            return {
              id: d.id,
              actorUid: typeof data.actorUid === 'string' ? data.actorUid : '',
              actorEmail: typeof data.actorEmail === 'string' ? data.actorEmail : '',
              actorName: typeof data.actorName === 'string' ? data.actorName : 'Admin',
              action: (data.action as AuditAction) || 'ADMIN_SIGN_IN',
              target: typeof data.target === 'string' ? data.target : '',
              createdAtMs: toTimestampMs(data.createdAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
        setAuditLogs(rows);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'adminAuditLogs');
      }
    );

    return () => {
      unsubAdmins();
      unsubLogs();
    };
  }, [authReady, user, isAuthorizedAdmin, isOwner]);

  const signInWithGoogle = useCallback(async (): Promise<{
    authorized: boolean;
    error?: string;
  }> => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const verified = await verifyAndSyncAdmin(result.user, true);
      if (verified) {
        setAdminProfile(verified);
        setAdminRole(verified.role);
        return { authorized: true };
      }
      setAdminProfile(null);
      setAdminRole(null);
      return {
        authorized: false,
        error: `Account ${result.user.email || 'signed-in user'} is not authorized for Owner Admin access.`,
      };
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      let message = 'Sign-in failed. Please try again.';
      if (code === 'auth/popup-closed-by-user') {
        message = 'Google sign-in popup was closed before completing authentication.';
      } else if (code === 'auth/popup-blocked') {
        message = 'Sign-in popup was blocked by the browser. Please allow popups for this site.';
      } else if (code === 'auth/cancelled-popup-request') {
        message = 'Another sign-in popup is already open.';
      } else if (err instanceof Error && err.message) {
        message = err.message;
      }
      setAuthError(message);
      return { authorized: false, error: message };
    } finally {
      setAuthLoading(false);
    }
  }, [verifyAndSyncAdmin]);

  const signOutAdmin = useCallback(async () => {
    setAuthLoading(true);
    try {
      if (auth.currentUser && isAuthorizedAdmin) {
        await writeAuditLog(auth.currentUser, 'ADMIN_SIGN_OUT', 'Signed out of Admin Dashboard');
      }
      await signOut(auth);
      setAdminProfile(null);
      setAdminRole(null);
      setAuthError(null);
    } catch (err) {
      console.error('Sign out error:', err);
    } finally {
      setAuthLoading(false);
    }
  }, [isAuthorizedAdmin, writeAuditLog]);

  const grantCoAdmin = useCallback(
    async (input: { uid: string; email: string; displayName: string }) => {
      if (!user || !isOwner) {
        throw new Error('Only the verified Platform Owner can authorize Co-Admins.');
      }

      const cleanUid = sanitizeString(input.uid, BLUEPRINT_CONSTRAINTS.maxIdLength);
      const cleanEmail = sanitizeString(input.email.toLowerCase(), BLUEPRINT_CONSTRAINTS.maxEmailLength);
      const cleanName = sanitizeString(input.displayName, BLUEPRINT_CONSTRAINTS.maxDisplayNameLength);

      if (!BLUEPRINT_CONSTRAINTS.idPattern.test(cleanUid)) {
        throw new Error('Invalid Firebase UID format. Only letters, numbers, "-" and "_" are allowed.');
      }
      if (!BLUEPRINT_CONSTRAINTS.emailPattern.test(cleanEmail)) {
        throw new Error('Please enter a valid Google email address.');
      }
      if (!cleanName) {
        throw new Error('Display name is required.');
      }
      if (cleanUid === user.uid) {
        throw new Error('You are already the verified Platform Owner.');
      }

      const path = `admins/${cleanUid}`;
      try {
        await setDoc(doc(db, 'admins', cleanUid), {
          uid: cleanUid,
          email: cleanEmail,
          displayName: cleanName,
          role: 'admin',
          status: 'active',
          addedByUid: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }

      await writeAuditLog(user, 'ADMIN_GRANTED', `${cleanName} (${cleanEmail})`);
    },
    [user, isOwner, writeAuditLog]
  );

  const toggleCoAdminStatus = useCallback(
    async (target: AdminRecord) => {
      if (!user || !isOwner || target.uid === user.uid) return;
      const nextStatus: AdminStatus = target.status === 'active' ? 'revoked' : 'active';
      const path = `admins/${target.uid}`;
      try {
        await updateDoc(doc(db, 'admins', target.uid), {
          status: nextStatus,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }

      await writeAuditLog(
        user,
        nextStatus === 'revoked' ? 'ADMIN_REVOKED' : 'ADMIN_REACTIVATED',
        `${target.displayName} (${target.email})`
      );
    },
    [user, isOwner, writeAuditLog]
  );

  const deleteCoAdmin = useCallback(
    async (target: AdminRecord) => {
      if (!user || !isOwner || target.uid === user.uid) return;
      const path = `admins/${target.uid}`;
      try {
        await deleteDoc(doc(db, 'admins', target.uid));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }

      await writeAuditLog(user, 'ADMIN_DELETED', `${target.displayName} (${target.email})`);
    },
    [user, isOwner, writeAuditLog]
  );

  const clearAuthError = useCallback(() => setAuthError(null), []);

  return (
    <AdminAuthContext.Provider
      value={{
        authReady,
        user,
        isAuthorizedAdmin,
        isOwner,
        adminRole,
        adminProfile,
        authLoading,
        authError,
        adminTeam,
        auditLogs,
        signInWithGoogle,
        signOutAdmin,
        grantCoAdmin,
        toggleCoAdminStatus,
        deleteCoAdmin,
        clearAuthError,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return ctx;
}
