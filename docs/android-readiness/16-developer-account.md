# 16. Developer account ownership recommendation

**Recommendation:** register a **Google Play organization account in the legal name of Waiyaki House LLC.**
Do not use a personal account belonging to any individual.

| Factor | Organization account | Personal account |
|---|---|---|
| Ownership | The LLC owns the app, the listing and its reviews. This survives staff changes. | Tied to one person's Google account |
| Verification | D-U-N-S number, organization documents, website verification, contact phone and email ([R2](05-play-requirements.md)) | Personal ID and device verification |
| Pre-production testing rule | The 12-tester, 14-day closed test rule does **not** apply. It is stated for personal accounts created after 13 Nov 2023 ([R3](05-play-requirements.md)). | Mandatory: 12 testers opted in for 14 days |
| Developer name on Play | "Waiyaki House LLC", consistent with the Privacy Policy | A person's name |
| Fee | US$25 one-time (no prepaid cards) | Same |

## Steps (each needs separate authorization; none were done in this audit)

1. **Get a D-U-N-S number.** Confirm whether Waiyaki House LLC already has one. If not, request it free from
   Dun & Bradstreet. Allow time for issue. The legal name and address must exactly match the registration
   documents.
2. **Choose the account owner.** Create or choose an organization-controlled Google account (for example a
   shared admin mailbox on the organization's domain), protected by two-factor authentication with two
   named owners.
3. **Register in Play Console** as an organization. Pay the US$25 fee with an organization card.
4. **Complete verification.** Submit the documents, verify tamuacademy.org, and verify the contact phone and
   email.
5. **Invite users with least privilege.** For example: a developer with release rights only; a content
   person with store-listing rights only.
6. **Secure the upload key.** Generate it only when the first build is authorized. Store it in the
   organization's password manager with two custodians. Never put it in git.

**Unverified items to confirm at registration:**
- current verification timelines;
- whether Google requires extra documents for the LLC's jurisdiction.
