# JobSecure Supabase setup

1. Create a Supabase project, then open **SQL Editor** and run `supabase/schema.sql`.
2. In **Authentication → Users**, create the admin email and password that will sign in at `/admin`.
3. Copy that user's UUID and run the final `insert into public.admin_users ...` line in `schema.sql` with the UUID added. Only listed users can view or change leads.
4. Copy `.env.example` to `.env` and fill in the project URL, anon key, and server-only service-role key. Keep the service-role key private; it is never used by the website browser bundle.
5. Start the API with `npm run server` and the website with `npm run dev`. Open `/#admin` locally to sign in. On a host configured with SPA fallback, `/admin` also works.

Every callback request is written to the `leads` table first. Email notifications are optional: configure the SMTP fields only if you want notification emails. A failed or missing email configuration does not discard a saved lead.

Before publishing, update `CORS_ORIGIN` and `VITE_API_URL` to your real website and API addresses. Add a bot-protection provider such as Cloudflare Turnstile before running paid advertising.
