CREATE TABLE public.resident_interests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_name text NOT NULL CHECK (length(trim(contact_name)) BETWEEN 2 AND 100),
  phone text NOT NULL CHECK (length(phone) BETWEEN 7 AND 30 AND phone ~ '^[+0-9() .-]+$' AND length(regexp_replace(phone, '[^0-9]', '', 'g')) >= 7),
  email text CHECK (email IS NULL OR (length(email) <= 254 AND email = lower(trim(email)) AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$')),
  estate_name text NOT NULL CHECK (length(trim(estate_name)) BETWEEN 2 AND 150),
  location text NOT NULL CHECK (length(trim(location)) BETWEEN 2 AND 200),
  is_resident boolean NOT NULL CHECK (is_resident = true),
  consent boolean NOT NULL CHECK (consent = true),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT (contact_name, phone, email, estate_name, location, is_resident, consent) ON public.resident_interests TO anon;
GRANT ALL ON public.resident_interests TO service_role;
ALTER TABLE public.resident_interests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Residents can express interest with contact consent" ON public.resident_interests FOR INSERT TO anon WITH CHECK (
  is_resident = true
  AND consent = true
  AND created_at = now()
  AND length(trim(contact_name)) BETWEEN 2 AND 100
  AND length(trim(estate_name)) BETWEEN 2 AND 150
  AND length(trim(location)) BETWEEN 2 AND 200
  AND length(phone) BETWEEN 7 AND 30
  AND phone ~ '^[+0-9() .-]+$'
  AND length(regexp_replace(phone, '[^0-9]', '', 'g')) >= 7
  AND (email IS NULL OR (length(email) <= 254 AND email = lower(trim(email)) AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'))
);