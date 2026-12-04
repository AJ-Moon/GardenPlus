# Contact, security and analytics

Historical baseline and earlier candidate evidence. [See the final integration](06-final-integration.md).

## Contact and WhatsApp

The production business number remains `+92 300 8450025`. The browser checks covered the desktop quote link, mobile navigation and ten general, Shop and service-specific inquiry entry points. The Shop inquiry uses the same dialog and number, with Pots and planters selected. Drafts contain the requested service and a website source marker. A WhatsApp click and a dialog opening are distinct analytics events, and neither confirms a message was sent or received.

The local API handled malformed JSON, invalid fields, honeypot entries, oversized requests, cross-site browser requests and missing credentials. The browser fallback kept the visitor's form data when returning to the form. The fallback now constructs the personal WhatsApp draft when the visitor activates the link. Its visible HTML link has a generic draft, so automatic outbound link measurement cannot read the personal message from that attribute. No audit message was sent over WhatsApp. A JavaScript-free visitor can reach phone and WhatsApp without exposing form fields in a URL.

The email stub verified the recipient, sender and Reply-To wiring with synthetic addresses, plus all five submitted fields in HTML and plain text. It verified that markup in the message is escaped, pending duplicates do not re-submit, and repeated valid request keys are passed to the provider. The HTTP handler requires an email receipt ID for success and returns a fallback-eligible failure when the response is invalid, the provider fails or the request exceeds the provider timeout. Recipient inbox delivery remains unverified. The production release must wait for the administrator to check the actual verified domain and settings, receive a test message, and match it to provider delivery evidence. [Local contact evidence](evidence/contact-checks.json) · [Fallback](screenshots/contact-fallback-mobile.jpg) · [Simulated acceptance](screenshots/contact-accepted-mock-desktop.jpg) · [Configuration steps](04-release-and-rollback.md)

## Analytics

Vercel Analytics remains installed and GA4 still loads only with its configured public measurement ID. The local browser stub observed a single `click_whatsapp` for an inquiry activation, `quote_form_submit` for starting a quote, and `generate_lead` only after the simulated provider acceptance. A fallback event shows that the alternate route was offered. The lead tracking listener still records telephone and email links and includes the page path, category and entry point where applicable. These properties differentiate the Shop and individual service inquiries. The stub observed no submitted names, email addresses, phone numbers or full messages in the custom analytics event payloads. Actual GA4 receipt, Vercel analytics entitlement and real lead attribution remain unverified in the connected workspace.

## Security and build checks

| Check | Result |
| --- | --- |
| Production build, TypeScript, ESLint | Passed using the locked dependencies. No existing test command is declared at the root. Browser and route checks ran independently. |
| npm advisory scan | The original lock contained nine production findings in the official registry at audit time, including a critical Next.js group. Updated Next.js and its ESLint package to 16.5.0, Zod to 4.6.7, and applied compatible transitive fixes. A clean install and full/production rescans showed zero advisories at audit time. |
| Secrets | No tracked environment file or matches for common key signatures were detected in the tracked source scan. Resend credentials are server-only. API logs record generic provider faults and status without response bodies that could include submitted data. No secret values were read from the hosting account. |
| Contact abuse | Existing honeypot, server validation and HTML escaping remain. Added a streamed 64 KiB cap, cross-site browser guard, provider timeout, and idempotency for legitimate retries. These controls do not impose a distributed per-IP limit. Confirm current Vercel abuse controls and Resend usage alerts during the administrator handoff. |
| Site links and runtime | Audited original links resolve. The 404 route produced its expected browser resource status. Reviewed external link attributes, client-only component gates, and the root/API environment-variable references. The disconnected sample CMS stays in the repository and is excluded from the deployment upload. |

The npm scan covers the root application lockfile and advisory data available on the audit date. The disconnected CMS is outside this application build. [Audit summary](evidence/security-audit.json) · [Next.js security advisories](https://github.com/vercel/next.js/security/advisories) · [Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys)
