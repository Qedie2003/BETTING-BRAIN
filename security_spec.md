# Security Specification for Betting Brain

## Data Invariants
1. A user can only create a tip if their role is 'tipster'.
2. Users can only edit or delete their own tips (if they are the owner).
3. Notifications are private to the recipient.
4. Messages are private to the participants of the chat room.
5. Win ratio and profitability stats for a tipster can only be updated by the system or via logic that verifies the authenticity of the results (though in this client-side demo, we'll enforce that tipsters update their own tips' status).
6. Followers can only follow once (unique combination).

## The "Dirty Dozen" Payloads (Rejected)
1. Creating a User document with `role: 'admin'` (not supported).
2. Creating a Tip without being a 'tipster'.
3. Updating another tipster's Tip status.
4. Reading another user's private notifications.
5. Sending a Message as someone else.
6. Reading a ChatRoom you are not part of.
7. Updating a User's `followersCount` directly without following.
8. Injecting a 1MB string into a `displayName`.
9. Deleting a Tip you don't own.
10. Creating a Comment on a non-existent Tip.
11. Updating a Tip's `createdAt` after creation.
12. Setting `uid` field to a different UID than `request.auth.uid`.

## Test Runner (Logic Verification)
A `firestore.rules.test.ts` would verify these, but I will implement the rules directly following the guidelines.
