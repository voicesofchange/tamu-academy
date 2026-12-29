# 15. Google Play listing drafts

> **Drafts for review.** Nothing has been entered in Play Console. The copy makes no claims about outcomes,
> accreditation, partnerships or learner numbers. Concepts are described in words. No mock-ups are
> presented as real screenshots.
>
> **Limits (Play Console Help, read 29 Dec 2026):**
> - "Your app title must be 30 characters or less."
> - "A short description should convey your app or game's message in 80 characters or less."
> - "A full description allows for 4,000 characters."
>
> Sources: [Metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842?hl=en),
> [Store listing best practices](https://support.google.com/googleplay/android-developer/answer/13393723?hl=en).

## Text

| Field | Draft | Length |
|---|---|---|
| App name | **Tamu Academy** | 12 of 30 |
| Short description | **Free, self-paced courses grounded in African and diaspora knowledge.** | 68 of 80 |
| Category | **Education** | n/a |
| Tags | Online courses; Economics; Public policy (choose from Play's list) | n/a |
| Contact email | A monitored organization address (to be confirmed by Waiyaki House LLC) | n/a |
| Website | https://tamuacademy.org | n/a |
| Privacy policy | https://tamuacademy.org/privacy | n/a |
| Account deletion link | https://tamuacademy.org/delete-account (**to be built**, [07](07-account-deletion.md)) | n/a |

### Full description (draft, about 1,430 characters)

> Tamu Academy is a free learning community from Waiyaki House LLC. Our self-paced courses are grounded in
> research, practical knowledge, and African and diaspora experience.
>
> Learn at your own pace in economics, public policy, data, technology, wellbeing, culture and history.
> Courses include:
> • Understanding African Economies and the Global System
> • Building Wealth Together
> • Sauti za Soko
> • Waiyaki wa Hinga
> • Mental Health, Community and Culture
> • The Diaspora Remittance Economy
> • Government Analytics
> • Energy, Green Growth and Sustainable Development
> • Power, Policy and the Public Good
> • Ubuntu and the Public Good
> • Data That Tells a Story
>
> What you can do:
> • Watch short narrated lessons with captions and full transcripts
> • Try interactive tools and practice questions with instant feedback
> • Save your progress and pick up where you left off, on your phone or computer
> • Earn a Tamu Academy certificate of completion that anyone can verify online
> • Learn in English, Kiswahili, Español or Français
> • Join Tamu Connections (18+) to meet other learners, with reporting and blocking tools and Community
>   Guidelines
>
> Your Tamu Academy account works the same in the app and on tamuacademy.org.
>
> Mental health content is for educational purposes only and is not a substitute for professional care.
>
> Certificates of completion recognize finished coursework. They are not academic credit or a professional
> qualification.

The final sentence must match the wording on the certificate pages. Confirm it before use.

## Graphic assets (specifications from official sources)

| Asset | Specification | Concept |
|---|---|---|
| App icon | 512×512, 32-bit PNG with alpha, ≤1024 KB, full square (Play applies the mask). No badges or text suggesting ranking or price. | The approved Tamu Academy logo, centred on a solid brand background with safe-zone padding. Also prepare an adaptive (maskable) icon for the manifest and Bubblewrap. |
| Feature graphic | 1024×500, JPEG or 24-bit PNG, no alpha. **Required.** | Brand gradient, the wordmark, and the line "Learn freely. Think globally." Keep text inside the central safe area. |
| Phone screenshots | 2–8; PNG or JPEG; ≤8 MB each; each side 320–3,840 px | Capture from the **real production app on a real device** after the TWA is built: home, catalogue, a module with captions, an interactive tool, progress, certificate, language picker, Connections safety tools. Use a reviewer or test account only, never a real learner's data. |
| Tablet screenshots | At least 4 if tablets are targeted | Same flows at 7- and 10-inch sizes |
| Preview video (optional) | A YouTube URL | 30-second walkthrough, built from real screen recordings |

## Content rating questionnaire (IARC): preparation notes

| Topic | Expected answer | Reason |
|---|---|---|
| Violence, sexual content, profanity, drugs, gambling | No | No such content. Historical courses (Waiyaki) discuss colonial history in an educational way; describe this accurately if asked. |
| Users can interact or exchange content | **Yes** | Tamu Connections messages, profiles and collaborations (18+) |
| Shares user location | No | |
| Digital purchases | No | |
| Sensitive topics | Mental health content is educational, with professional-help signposting | Answer honestly; this may affect the rating |

## Reviewer access instructions (template)

> Most of Tamu Academy can be explored without signing in (home, courses, course pages, certificate
> verification). To review signed-in features, sign in with the test account below. It has an enrolled
> course with sample progress and an issued sample certificate. Tamu Connections requires confirming you are
> 18 or older and accepting the Community Guidelines.
> Email: `[reviewer account, created at submission]`  Password: `[provided in Play Console only]`

**The credentials must be created only at submission time, held only in Play Console, and belong to a
non-admin test account with synthetic data.**
