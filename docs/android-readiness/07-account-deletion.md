# 07. Account deletion assessment

> **Update, 29 December 2026: built.** Learners can delete their account from **My Profile → Delete your
> account**, and the public page **https://tamuacademy.org/delete-account** explains how, including what to
> do without signing in. It is linked from the footer and the Privacy Policy. Implementation:
> `base44/functions/deleteMyAccount`, `base44/shared/account-deletion.js`,
> `src/components/profile/DeleteAccountCard.jsx`, `src/pages/DeleteAccount.jsx`. Tests: `account-deletion.mjs`
> (19 checks) and `account-deletion-browser.mjs` (17 checks, emulated Android phone).
> Decisions taken: certificates are deleted (their codes stop verifying); reports filed *about* the learner are
> kept for safety review; administrator accounts cannot self-delete. **Still to verify on the live platform:**
> that the server's `User.delete` call ends the account and its sign-in as expected, how long Base44 keeps
> deleted records restorable, and that Connections profile photo files are removed from storage (the
> link is deleted; the file itself may need a manual purge).
> The assessment below is kept as it was written.

## Requirement (official, read 29 Dec 2026)

> "If your app enables account creation, you must: provide users with an in-app path to delete their app
> accounts and associated data; and provide a web link resource where users can request app account
> deletion and associated data deletion."
> ([Play Console Help 13327111](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en))

The web link must also be entered in the Data safety form. Account creation happens inside the website, so
the requirement applies to the TWA.

## Current state

| Path | Exists? | Evidence |
|---|---|---|
| In-app deletion of a **Tamu Academy account** | **No** | No "delete account" UI or function in `src/` or `base44/functions/` |
| Web page to request account deletion | **No** dedicated page | The Privacy Policy says learners may request deletion by emailing info@sustainthevoices.org |
| In-app deletion of the **Connections profile** | Yes | "Delete My Connections Profile" with confirmation (`ProfileSection.jsx`; `connectionsApi.deleteProfile`). The Privacy Policy correctly says this does not delete the learner account. |

**Finding A-1: Critical. This blocks Google Play submission.**

## Recommended design (for separate authorization; not built in this audit)

1. **Profile → "Delete my account"**
   - Explain what will be deleted and what will be kept.
   - Ask the learner to type DELETE or re-enter their password.
   - Then call a new server function, `deleteMyAccount`.
2. **Server function**
   - Runs as the signed-in user, with rate limiting.
   - Deletes or anonymizes every learner-owned record, across:
     - User profile fields;
     - CourseEnrollment, ModuleProgress, SectionProgress, ModuleOpen;
     - QuizAttempt, KiooAttempt, GuideResponse;
     - the Soko*, capstone, project and WealthCapstone records;
     - EmailPreference and EmailOpenEvent (matched by email);
     - ConnectionProfile, Connection, ConnectionMessage, ConnectionBlock;
     - collaboration membership;
     - LearnerStory, if it is linked to the learner.
   - Finally removes the platform user. The Base44 management API has "Remove app user" and "Deprovision an
     app user" operations. **Whether a backend function may call these is unverified**, so confirm with
     Base44.
3. **Certificates: decide a policy.** Option (a): revoke them, so verification shows "no longer available".
   Option (b): keep only the verification record (name, course, date) under legitimate interest, for a
   stated period. Disclose whichever is chosen.
4. **Reports filed against or by the learner:** keep them for a limited safety period, with personal
   details removed where possible. Disclose this.
5. **Public web page `/delete-account`**
   - Reachable without signing in.
   - Explains the in-app steps.
   - Offers a request form for learners who cannot sign in, with email verification before any deletion.
   - Link it from the Privacy Policy, the footer and the Play listing.
6. **Staff spreadsheets:** remove the learner from Google Sheets exports on the next export run, or document
   a manual purge.
7. **Session recordings:** none are being made now. Base44 has a GDPR erase endpoint for past recordings;
   use it if any remain within the retention period.
8. **Tests:** add a harness test proving that a deleted learner's records are gone from every entity, and
   that other learners are unaffected.

**Effort estimate:** 5–8 developer days, including tests, translations in four languages, and the Privacy
Policy update. Dependency: confirm Base44 user-removal capability.
