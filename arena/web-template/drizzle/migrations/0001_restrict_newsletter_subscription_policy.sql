ALTER POLICY "Visitors can subscribe" ON public.newsletter_subscribers
WITH CHECK (
  length(email) BETWEEN 3 AND 254
  AND email = lower(trim(email))
  AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  AND consent_at = now()
  AND created_at = now()
);