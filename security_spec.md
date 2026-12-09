# ZEVORA Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Strict Client Ownership**: Every `ProjectOrder` in `/orders/{orderId}` must have `clientId == request.auth.uid` on creation, and `clientId` is immutable. Clients can only `get` or `list` orders where `resource.data.clientId == request.auth.uid`.
2. **PII Isolation**: `/users/{userId}` contains client email and WhatsApp number and is strictly readable only by `userId == request.auth.uid` or `isAdmin()`. Blanket signed-in reads are forbidden.
3. **Admin Authority via Database + Verified Bootstrapped Email**: Client records cannot hold `role` or `isAdmin` fields. Administrative authority is determined strictly by `exists(/databases/$(database)/documents/admins/$(request.auth.uid))` or the verified bootstrapped founder email (`usmanqadir993@gmail.com` with `email_verified == true`).
4. **Master Gate on Subcollections**: Messages in `/orders/{orderId}/messages/{messageId}` must verify parent order ownership (`get(.../orders/$(orderId)).data.clientId == request.auth.uid`) or `isAdmin()`, and `senderRole` must match the caller's actual authority (`'client'` for owner, `'admin'` for admin).
5. **Client Update Partitioning & Terminal Locking**: Clients cannot alter `status` to `'Completed'`, `paymentStatus`, `deliveryUrl`, or `deliveryNotes`. Once an order reaches `'Completed'` or `'Cancelled'`, clients cannot modify it (`isAdmin()` override only). Clients can only submit revision requests (`status == 'Revision Requested'` and `revisionNotes`) when the current status is `'Awaiting Feedback'` or `'In Progress'`.
6. **Public Catalogs Read-Only to Non-Admins**: `/services`, `/portfolio`, and `/testimonials` contain no PII and are publicly readable, but writable exclusively by `isAdmin()`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing on Order Create**: User A sets `clientId: "user_B"` when creating `/orders/ord_1`. -> `PERMISSION_DENIED`.
2. **Shadow Field Injection on Profile**: User A creates `/users/user_A` with extra field `isAdmin: true`. -> `PERMISSION_DENIED`.
3. **Email Spoofing Without Verification**: Attacker sets email claim to `usmanqadir993@gmail.com` with `email_verified: false` to read `/orders`. -> `PERMISSION_DENIED`.
4. **Unscoped List Query Scraping**: User A queries `collection('orders')` without `where('clientId', '==', uid)`. -> `PERMISSION_DENIED`.
5. **Cross-Client PII Read**: User A attempts `getDoc(doc(db, 'users', 'user_B'))`. -> `PERMISSION_DENIED`.
6. **Self-Service Payment Bypass**: Client updates their own order setting `paymentStatus: 'Paid in Full'`. -> `PERMISSION_DENIED`.
7. **Terminal State Mutation**: Client attempts to update `revisionNotes` after admin marked order `status: 'Completed'`. -> `PERMISSION_DENIED`.
8. **Admin Role Impersonation in Message**: Client creates `/orders/ord_1/messages/msg_1` with `senderRole: 'admin'`. -> `PERMISSION_DENIED`.
9. **Parent Order Hijack in Message Subcollection**: User B attempts to post a message inside User A's `/orders/ord_A/messages/msg_1`. -> `PERMISSION_DENIED`.
10. **ID Poisoning / Resource Exhaustion**: Attacker writes document with 500-char ID or 10KB `projectDescription` exceeding `maxLength: 4000`. -> `PERMISSION_DENIED`.
11. **Timestamp Forgery**: Client creates an order with backdated `createdAt` instead of `request.time`. -> `PERMISSION_DENIED`.
12. **Catalog Tampering**: Non-admin user attempts to update `/services/web-development` pricing to `$0`. -> `PERMISSION_DENIED`.
