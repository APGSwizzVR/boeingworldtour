# Boeing World Tour

Next.js website for a Boeing-only MSFS 2024 world tour and €5,000 PC fundraiser.

## Stack
- Next.js App Router
- Supabase Auth, Postgres and Realtime
- Vercel hosting
- SimBrief flight-plan import endpoint
- MSFS companion-addon telemetry endpoint (addon still to be built)

## Setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local` and set the Supabase URL, anon key, service role key, Buy Me a Coffee URL and flight ingest secret.
4. In Supabase Auth, enable email OTP/magic links and set the site URL to your Vercel domain.
5. Deploy on Vercel with the same environment variables.
6. Add the public Buy Me a Coffee page URL to `NEXT_PUBLIC_BMAC_URL`.

## Access model
Passenger view is public. Pilot controls are displayed only when the authenticated Supabase email is exactly `randommonke71@gmail.com`. Database write policies enforce the same allowlist. Never expose the Supabase service-role key to the browser.

## Integrations still requiring configuration
- SimBrief import uses the pilot's SimBrief user ID and must be tested against a generated plan.
- The MSFS 2024 toolbar addon is a separate companion project. It must file/import the flight, send authenticated telemetry to `/api/live`, and provide a Go Live / End Flight control.
- Fundraising totals currently update in Supabase Realtime. Buy Me a Coffee payment-to-total automation requires a supported webhook/automation integration or an admin reconciliation process; the donation button itself links to the configured page.

## Important destination note
The initial country checklist is based on the 193 UN member states, excluding Vatican City, Andorra, Liechtenstein, Monaco, San Marino and Palestine because they do not currently provide a usable runway for this challenge. Country airport selections are deliberately left unset until a runway suitable for the selected Boeing type is verified. Do not treat every listed country as Boeing-accessible until that airport/runway review is complete.
