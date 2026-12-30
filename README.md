# ChainSight

Landing page for a buyer payment-risk check for manufacturers. Vite, React, TypeScript, Tailwind, Supabase.

## Run locally

    npm ci
    npm run dev

## Deploy

Website (Netlify): import this repository; `netlify.toml` holds the build settings.
To use a different Supabase project, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`,
and update `project_id` in `supabase/config.toml`.

Backend (Supabase CLI):

    supabase login
    supabase link --project-ref <project-ref>
    supabase db push
    supabase secrets set RESEND_API_KEY=<key>
    supabase functions deploy send-waitlist-confirmation
