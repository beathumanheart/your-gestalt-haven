-- Solidarity scale moves from €40–100 to €60–100 (2026-12-02).
-- The site copy was changed in PR #92; this brings the published scale
-- (slider, booking flow, Service JSON-LD) in line with it.
-- Only rows still on the old scale are touched, so a session type whose
-- range was set to something else in the admin dashboard is left alone.
UPDATE public.session_types
SET min_price = 60,
    max_price = 100
WHERE pricing_type = 'solidarity'
  AND min_price = 40
  AND max_price = 100;
