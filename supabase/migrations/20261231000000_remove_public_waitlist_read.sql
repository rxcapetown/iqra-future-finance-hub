-- The waitlist holds personal data: anyone may sign up, nobody may read it with the public key.
DROP POLICY IF EXISTS "Public read access for waitlist" ON public.waitlist;
