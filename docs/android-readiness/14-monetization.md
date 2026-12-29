# 14. Monetization and billing policy

**Current state (verified):**
- All courses and certificates are free.
- There is no checkout, payment, subscription or Stripe/PayPal code in `src/`. The matches for "price" are
  economics teaching tools, such as the Sauti price tool and the inflation and break-even calculators.
- No ads are served.
- The Privacy Policy states there is no advertising use of personal data.

**Policy (read 29 Dec 2026):** Google Play [Payments policy](https://support.google.com/googleplay/android-developer/answer/9858738?hl=en).
"Developers charging for app downloads … must use Google Play's billing system"; apps "may not lead users to
a payment method other than Google Play's billing system" for in-app digital purchases, subject to the
policy's listed exceptions.

**Assessment:** compliant as long as Tamu Academy stays free in the app.

**Guardrails for the future.** These are recommendations only: no pricing or payment changes were made.
1. **Paid digital content requires a review first.** That covers paid courses, premium certificates and
   subscriptions sold inside the app. Google Play Billing or an approved alternative-billing programme may
   be needed in some regions.
2. **Donation links need policy checks.** Do not add links to external donation or payment pages inside the
   app without a policy review. Treat any "Support us" button the same way.
3. **Institutional contracts handled outside the app are generally outside Play billing.** Examples are
   partner licences or facilitator training arranged by email. Do not advertise them with payment links
   inside the app.
4. **Data safety would change.** If ads are ever added, the Data safety form, the target audience settings
   and the Families rules must be revisited.
