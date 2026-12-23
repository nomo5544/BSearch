# Security Specification — BibleRS Cloud Sync

## 1. Data Invariants
1. Every document under `/users/{userId}/private/profile` and `/users/{userId}/sync/*` is strictly private to the authenticated, email-verified user whose `request.auth.uid == userId`.
2. No unauthenticated or cross-user read, list, create, update, or delete is allowed anywhere in the database (default-deny catch-all at root).
3. All `userId` path variables must satisfy `isValidId(userId)` (`<= 128` chars, `^[a-zA-Z0-9_\-]+$`).
4. Owner identity fields (`uid` on profile, `ownerId` on sync documents) must equal `request.auth.uid` on create and remain immutable on update.
5. Temporal fields (`createdAt`, `updatedAt`) must strictly equal `request.time` on create; `createdAt` is immutable on update and `updatedAt` must equal `request.time`.
6. Every document enforces strict allowed keys (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update) to prevent shadow fields.
7. Every string, list, and map enforces explicit type and upper-bound size limits (`readerFontSize` in `14..40`, `items.size() <= 100` for bookmarks, `colors.size() <= 500` for highlights, `items.size() <= 180` for history, `plans.size() <= 30` for custom plans).
8. `allow list` on `/users/{userId}/sync/{docId}` explicitly enforces `isVerifiedOwner(userId) && resource.data.ownerId == request.auth.uid` (no client-delegated security).

## 2. "Dirty Dozen" Adversarial Payloads (Must All Return `PERMISSION_DENIED`)
1. **Cross-user read**: Authenticated user `alice` reads `/users/bob/sync/bookmarks`.
2. **Cross-user write**: Authenticated user `alice` writes `/users/bob/sync/preferences` with `ownerId: "bob"`.
3. **Spoofed ownerId**: User `alice` creates `/users/alice/sync/reading` with `ownerId: "bob"`.
4. **Unverified email write**: User `alice` with `email_verified: false` attempts to create `/users/alice/private/profile`.
5. **Shadow field injection**: User `alice` creates `/users/alice/sync/preferences` with extra ghost field `isAdmin: true`.
6. **Immutable `createdAt` tamper**: User `alice` updates `/users/alice/sync/bookmarks` changing `createdAt`.
7. **Forged `updatedAt` timestamp**: User `alice` updates `/users/alice/sync/preferences` with client timestamp instead of `request.time`.
8. **Invalid font size out of range**: User `alice` writes `readerFontSize: 999` to `/users/alice/sync/preferences`.
9. **Invalid language enum**: User `alice` writes `uiLang: "xx"` to `/users/alice/sync/preferences`.
10. **ID poisoning**: Request targeting `/users/<200-char-junk>/sync/reading`.
11. **Unbounded array bomb**: User `alice` writes `items` with 101 entries to `/users/alice/sync/bookmarks`.
12. **PII leak attempt**: Authenticated user `bob` reads `/users/alice/private/profile`.
