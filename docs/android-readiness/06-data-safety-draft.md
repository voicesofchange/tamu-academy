# 06. Data inventory and preliminary Data safety draft

> **This is a working draft for Waiyaki House LLC's review. It has not been submitted, and it is not
> certified as accurate.** The organization must confirm every answer, ideally with legal advice, after the
> remediation items below are fixed. Categories follow Google Play's Data safety form
> ([official guidance](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en),
> read on 29 Dec 2026).

## Data inventory (from the code and entity schemas)

| Data | Where stored | Purpose | Required? | Who can read |
|---|---|---|---|---|
| Name, email, password (hashed by Base44) or Google account identity | Base44 `User` | Account, sign-in, certificates | Required | Learner; admins |
| Age range, country, city or community, preferred language, education level, learner category, self-described identity (free text) | `User` | Personalization; Connections age gate | Optional (age range is needed for Connections) | Learner; admins |
| Enrolments, module progress, section progress, quiz attempts and scores | `CourseEnrollment`, `ModuleProgress`, `SectionProgress`, `QuizAttempt`, `KiooAttempt`, `ModuleOpen` | App functionality, progress, certificates | Required for courses | Learner; admins |
| Free-text submissions: reflections, discussions, action plans, capstones, projects, guide responses | `Soko*`, `TemplateCapstoneSubmission`, `WaiyakiProject`, `WealthCapstone`, `GuideResponse` | Learning activities; reviewer feedback | Optional (needed for some certificates) | Learner; admins and reviewers |
| Certificates (name, course, verification code) | `CourseCertificate` | Certificate issue and **public verification** by code | Generated on completion | Learner; admins; anyone holding the code (verify page) |
| Connections profile: display name, **photo**, bio, languages, interests, skills, experience | `ConnectionProfile` | Community matching | Optional, 18+ | Other active members (by visibility setting); admins |
| **In-app messages** between members | `ConnectionMessage` | Community communication | Optional | The two participants (through the server API); admins |
| Collaborations and items | `Collaboration`, `CollaborationItem` | Group projects | Optional | Members; admins |
| Reports and blocks | `ConnectionReport`, `ConnectionBlock` | Safety and moderation | Optional | Admins |
| Contact form: name, email, country, organization, role, message | `ContactInquiry` | Responding to enquiries | Optional | Admins |
| Learner stories | `LearnerStory` | Testimonials (published only when approved) | Optional | Public when approved |
| Email preferences and **email-open tracking** (recipient email, open time, open count, **user agent**) | `EmailPreference`, `EmailOpenEvent` | Check-in emails; engagement measurement | Automatic for emailed learners | Admins |
| Product analytics events (`user_registered`, `course_started`) | Base44 analytics | App analytics | Automatic | Base44 / admins |
| Exports of learner name, email and progress to **Google Sheets** | Google Sheets (staff spreadsheet) | Staff reporting | Automatic (admin-run functions) | Staff with sheet access |
| Rate-limit keys | `RateLimitEvent` | Abuse prevention | Automatic | Admins |
| Session recordings | Base44 | Off since December 2026 (checked by API: `enabled: false`) | n/a | n/a |
| Third parties loaded in the page | Google Fonts, YouTube (embedded lessons), media.base44.com | Fonts, video, icons | Automatic on page load | Google / Base44 receive IP address and user agent |

## Preliminary answers (draft)

| Data safety question | Draft answer |
|---|---|
| Does the app collect or share any required user data types? | **Yes, collects.** |
| Is all collected data encrypted in transit? | **Yes.** HTTPS only; HSTS is enabled. |
| Do you provide a way for users to request that their data be deleted? | **Not yet.** Must become "Yes" with a web link before submission ([07](07-account-deletion.md)). |
| **Personal info:** name, email address, user IDs | Collected. Purposes: account management, app functionality, communications. Required. Not shared. |
| Personal info: other (age range, country, education, self-described identity) | Collected. Optional. Purposes: personalization, app functionality. |
| **Photos** | Collected (Connections profile photo). Optional. App functionality. |
| **Messages:** other in-app messages | Collected (Connections). Optional. App functionality. |
| **App activity:** app interactions; other user-generated content | Collected (progress, quiz results, reflections, capstones). App functionality; analytics. |
| **App info and performance** | Base44 platform logs (unverified detail). Confirm with Base44. |
| **Device or other IDs** | Probably **not** collected by the app itself. The user agent in `EmailOpenEvent` is not a device ID, but confirm with counsel. |
| Location | Approximate location is **not** collected from the device. Country and city are typed by the learner (personal info). |
| Financial, health, contacts, calendar, audio, files | **Not collected.** Mental Health course content is educational. No health data is requested. Free-text reflections could contain such information if a learner chooses to write it; review how this is disclosed. |
| Shared with third parties? | Base44 (hosting) and Google Sheets (staff exports) act as **service providers** on the organization's behalf. Under Play's definition that is not "sharing", but Google receiving page requests for Fonts and YouTube needs review. |

## Discrepancies between practice and the published Privacy Policy

| ID | Practice in code | Privacy Policy (updated 23 Dec 2026) | Severity | Fix |
|---|---|---|---|---|
| P-1 | Learners can't delete their own account | Says to email info@sustainthevoices.org for deletion | **Critical (Play)** | Self-service deletion plus a web request page; update the policy |
| P-2 | Check-in emails carry an open-tracking pixel (`trackEmailOpen` records email, time, user agent) | Says Tamu Academy uses no third-party advertising pixels (true), but **does not mention first-party email-open tracking** | High | Disclose it; consider an opt-out (EmailPreference already exists) |
| P-3 | Admin functions export learner name, email and progress to Google Sheets | Not mentioned | High | Name Google as a processor for staff reporting, or stop exporting emails |
| P-4 | Google Fonts are loaded from Google servers on every page | Not mentioned (YouTube is) | Medium | Disclose, or self-host the fonts (also faster, see [13](13-performance.md)) |
| P-5 | Base44 product analytics events | Hosting by Base44 is mentioned; analytics events are not specifically | Low | One sentence |
| P-6 | Profile allows "Under 18" | "Not directed at children under 13" | Medium | Clarify that 13–17 learners may use courses (but not Connections), or set a minimum age at sign-up |
| P-7 | No retention periods for learner records | Retention is stated only for session recordings | Medium | State retention for accounts, submissions, messages and reports |
