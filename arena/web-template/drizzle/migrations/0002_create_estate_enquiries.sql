CREATE TABLE public.estate_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_type text NOT NULL CHECK (request_type IN ('site_visit', 'suitability')),
  contact_name text NOT NULL CHECK (length(trim(contact_name)) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (length(email) <= 254 AND email = lower(trim(email)) AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  phone text NOT NULL CHECK (length(phone) BETWEEN 7 AND 30 AND phone ~ '^[+0-9() .-]+$'),
  estate_name text NOT NULL CHECK (length(trim(estate_name)) BETWEEN 2 AND 150),
  location text NOT NULL CHECK (length(trim(location)) BETWEEN 2 AND 200),
  home_count integer NOT NULL CHECK (home_count BETWEEN 1 AND 100000),
  contact_role text NOT NULL CHECK (contact_role IN ('estate_manager', 'committee_member', 'developer', 'resident', 'other')),
  rooftops text CHECK (rooftops IN ('available', 'limited', 'unknown')),
  carports text CHECK (carports IN ('available', 'limited', 'none', 'unknown')),
  backup_needs text[] NOT NULL DEFAULT '{}',
  notes text NOT NULL DEFAULT '' CHECK (length(notes) <= 2000),
  consent boolean NOT NULL CHECK (consent = true),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (backup_needs <@ ARRAY['lighting', 'wifi', 'fridge', 'tv', 'security', 'home_office']::text[]),
  CHECK (request_type <> 'suitability' OR (rooftops IS NOT NULL AND carports IS NOT NULL AND cardinality(backup_needs) > 0))
);
GRANT INSERT (request_type, contact_name, email, phone, estate_name, location, home_count, contact_role, rooftops, carports, backup_needs, notes, consent) ON public.estate_enquiries TO anon;
GRANT ALL ON public.estate_enquiries TO service_role;
ALTER TABLE public.estate_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit validated estate enquiries" ON public.estate_enquiries FOR INSERT TO anon WITH CHECK (
  consent = true
  AND created_at = now()
  AND length(trim(contact_name)) BETWEEN 2 AND 100
  AND length(trim(estate_name)) BETWEEN 2 AND 150
  AND length(trim(location)) BETWEEN 2 AND 200
  AND length(email) <= 254
  AND email = lower(trim(email))
  AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  AND home_count BETWEEN 1 AND 100000
  AND request_type IN ('site_visit', 'suitability')
  AND (request_type <> 'suitability' OR (rooftops IS NOT NULL AND carports IS NOT NULL AND cardinality(backup_needs) > 0))
);