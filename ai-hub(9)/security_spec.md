# AI Hub — Admin Authentication & RBAC Security Specification

## 1. Data Invariants
1. **Default-Deny Global Gate:** All unspecified paths under `/databases/{database}/documents` return `PERMISSION_DENIED`.
2. **Verified Email Requirement:** Every authenticated admin read or write strictly requires `request.auth != null && request.auth.token.email_verified == true`.
3. **Bootstrapped Platform Owner:** `sathish00108@gmail.com` (only when `email_verified == true`) is the sole bootstrapped owner who can grant, suspend, reactivate, or delete other `/admins/{adminId}` records.
4. **No Self-Escalation:** Regular signed-in users can never create or update their own `/admins/{uid}` document to gain `role: 'admin'` or `role: 'owner'`.
5. **PII Isolation:** `/admins/{adminId}` contains email addresses. `get` is restricted strictly to the bootstrapped owner or `adminId == request.auth.uid`; `list` is restricted strictly to the bootstrapped owner or `resource.data.uid == request.auth.uid` without any `get()`/`exists()` calls inside `allow list`.
6. **Immutable Audit Trail:** `/adminAuditLogs/{logId}` is append-only (`allow update, delete: if false;`), requires `actorUid == request.auth.uid` and `createdAt == request.time`, and only active verified admins or the bootstrapped owner can create entries.
7. **Strict Schema & Path Hardening:** All document IDs (`adminId`, `logId`) are validated with `isValidId()` (`^[a-zA-Z0-9_\-]+$`, max 128 chars), every string enforces `.size()` bounds matching `firebase-blueprint.json`, and all writes enforce strict `hasAll` + `hasOnly` / `affectedKeys().hasOnly()`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Admin Read:** Unauthenticated `get(/admins/ownerUid)` -> Denied.
2. **Unverified Email Spoof:** Authenticated with `email: 'sathish00108@gmail.com'` and `email_verified: false` -> Denied.
3. **Self-Privilege Escalation:** Non-owner user attempts `create(/admins/{ownUid})` with `{ role: 'owner', status: 'active' }` -> Denied.
4. **Shadow Field Injection on Admin Create:** Owner creates `/admins/user123` with extra ghost field `isSuperUser: true` -> Denied by `hasOnly`.
5. **UID Mismatch Identity Spoofing:** Owner creates `/admins/user123` with `data.uid = 'otherUser456'` -> Denied (`data.uid == adminId`).
6. **Co-Admin Revoking Owner:** Active Co-Admin attempts `update` or `delete` on another `/admins/{otherUid}` -> Denied (Owner-only).
7. **ID Poisoning Attack:** Attempt `create(/admins/../../evil$id)` or 300-char ID -> Denied by `isValidId()`.
8. **String Exhaustion / Denial of Wallet:** Owner creates `/admins/user123` with a 5,000-char `displayName` -> Denied by `.size() <= 120`.
9. **Client-Forged Timestamp:** Admin creates `/adminAuditLogs/log1` with a past client timestamp instead of `request.time` -> Denied (`createdAt == request.time`).
10. **Audit Log Tampering / Deletion:** Even Owner attempts `update` or `delete` on `/adminAuditLogs/log1` -> Denied (immutable audit log).
11. **Audit Log Impersonation:** Co-Admin creates `/adminAuditLogs/log2` with `actorUid: 'ownerUid'` -> Denied (`actorUid == request.auth.uid`).
12. **Blanket PII List Scraping:** Non-owner authenticated user calls `list(/admins)` without filtering to own UID -> Denied (`resource.data.uid == request.auth.uid`).
