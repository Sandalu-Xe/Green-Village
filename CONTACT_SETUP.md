# Contact form — Resend and Cloudflare Workers

The existing `/contact` page now sends to `/api/contact`. Cloudflare runs `worker/index.mjs`, which calls Resend over HTTPS. All enquiries go to **hmgheenkenda@gmail.com**. The visitor's address is Reply-To, so replying in Gmail responds to the visitor. The form does not make reservations or send automatic replies.

## 1. Verify your sending domain in Resend

1. Sign into Resend and open **Domains → Add domain**.
2. Add `greenvillagehomestay.com` (or a dedicated subdomain you own).
3. In Cloudflare, open that domain's **DNS → Records**. Copy the exact DNS records shown by Resend, including the hostnames and values. Do not guess the values or replace existing website records or mailbox MX records. Use DNS-only for any email CNAME record.
4. Return to Resend and verify the domain. Wait until its sending status is Verified.
5. For the root domain above, use `Green Village <contact@greenvillagehomestay.com>` as the sender. If you verify a subdomain instead, the sender must use that exact subdomain.

Your Gmail address is the recipient, not the From address. You do not need Resend inbound-email setup or a paid Gmail mailbox to receive form submissions. The From address must belong to your verified domain; the `resend.dev` testing sender is not the production setup.

Reference: https://resend.com/docs/dashboard/domains/introduction

## 2. Create a restricted Resend API key

In Resend → API Keys, create a **Sending access** key limited to your verified domain where supported. Copy it directly into Cloudflare in the next step. Never put it in frontend code, `NEXT_PUBLIC_*`, GitHub, screenshots, or chat.

## 3. Configure the production Worker

Cloudflare → Workers & Pages → **green-village** → Settings → Variables and Secrets. Add these as runtime **Secrets**, not only build variables:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | Your Resend sending API key |
| `CONTACT_FROM` | `Green Village <contact@greenvillagehomestay.com>` |

Save/deploy the secret settings. Use the exact verified sender domain.

Alternatively, from this repository on a trusted computer, use Wrangler's interactive secret prompts:

```sh
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_FROM
```

Do not include secret values in shell commands. Cloudflare persists Worker secrets across ordinary deployments.

## 4. Deploy the code

Keep the existing Git integration targeting this repository's `main` branch:

- Build: `npm run build`
- Deploy: `npx wrangler deploy`
- Root: repository root
- Use Wrangler 4.36.0 or later (required by the rate-limit binding).

The committed `wrangler.jsonc` now specifies the Worker entry point, ASSETS binding, `/api/*` Worker-first routing, and CONTACT_RATE_LIMITER. Continue deploying as a **Worker with static assets**, not a static-only Pages upload. The website remains static; only the contact endpoint invokes the email handler. Keep your existing custom-domain routes.

Rate limiting permits approximately five attempts per IP per minute per Cloudflare location. Namespace `100708` should be unique to this limiter in your account; change it if another Worker already uses that namespace. This plus the honeypot reduces basic spam, but is not complete bot protection. Add Turnstile if abuse appears.

References:
- https://developers.cloudflare.com/workers/static-assets/binding/
- https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/

## 5. Verify a real message after deployment

1. Open `https://greenvillagehomestay.com/contact` (or the www hostname).
2. Enter your name, an email you control and an identifiable test message of at least 10 characters.
3. Select **Send message** once. Confirm the success message.
4. In Resend → Emails, check the message status. API acceptance is not proof of inbox delivery.
5. Check `hmgheenkenda@gmail.com`, including Spam. Reply and confirm the recipient is the address entered in the form.
6. Check required/invalid fields on phone and desktop. Confirm repeated attempts show the rate-limit message instead of false success.

Do not send confidential information in test messages. Production sending has not been tested by the coding agent and requires your account configuration.

## Troubleshooting

- **503 / temporarily unavailable:** runtime secrets or rate limiter missing; confirm they are on the production `green-village` Worker, then redeploy.
- **502 / could not send:** inspect Resend's dashboard for a rejected sender, domain verification issue, API-key permissions or quota. Never put provider errors or keys into public error messages.
- **429:** wait a minute before trying again. People sharing an IP share the approximate limit.
- **403:** submit from the configured root or www domain. workers.dev and localhost are deliberately not production-approved origins.
- **404/405 or HTML instead of JSON:** the Worker entry point/API routing was not deployed. Static hosting alone cannot send emails.
- **Success but no inbox message:** check Resend delivery/bounce status and Gmail Spam; verify recipient spelling. Success means Resend accepted the message, not guaranteed delivery.
- **Timeout:** delivery may be uncertain. Check Resend before resubmitting to avoid duplicate enquiries.

The plain `npm start` preview serves only static assets. It cannot send emails. For integration testing use `npx wrangler dev` with test credentials and deliberately configured local test origins, or use the production acceptance procedure above. Do not relax the production origin list to `*`.

## Validation performed

Automated tests mock Resend; they do not send email. They cover the fixed recipient, Reply-To, plain-text payload, invalid input, request size, origin checks, rate limiting, missing settings, provider/network failures and static routing. Browser/real-device checks and an actual inbox delivery check remain required.
