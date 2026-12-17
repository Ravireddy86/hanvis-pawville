# Hanvi's Pawville — app starter
React + Vite starter with Supabase email/password sign-in, English/Telugu toggle, and role-aware admin/doctor dashboard shell.

## Deploy on Vercel
1. Import this GitHub repository into Vercel.
2. Framework: Vite; build command: `npm run build`; output directory: `dist`.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables using the Supabase project URL and publishable/anon key.
4. Never add a Supabase service-role or secret key to this frontend.

## Before real clinic use
This is a starter shell, not a finished clinic system. Complete and test Row Level Security policies, secure staff onboarding and role-change protection, audit logging, backups, privacy controls, and server-side authorization before entering real patient data. The emergency phone in the starter must be verified before release.
