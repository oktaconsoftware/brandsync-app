
A 10-keyword SEO manager with generated local suggestions and database persistence.
A support-ticket modal that creates trackable tickets.
Active promotional and announcement banners.
A notification center backed by new review activity with mark-all-read.
An automatically generated daily social post with copy action.
A configurable BrandSync tutorial-video modal.
A profile-completion assistant for missing Instagram, Facebook, and website links.

seed-plan.js 

INSERT INTO plans (id, plan_name, monthly_price, quarterly_price, half_yearly_price, yearly_price, is_active, updated_at)
VALUES (1, 'smart', 199, 567, 1075, 2030, true, '2026-08-10 16:29:35.283')
ON CONFLICT (id) DO UPDATE SET
  plan_name = EXCLUDED.plan_name,
  monthly_price = EXCLUDED.monthly_price,
  quarterly_price = EXCLUDED.quarterly_price,
  half_yearly_price = EXCLUDED.half_yearly_price,
  yearly_price = EXCLUDED.yearly_price,
  is_active = EXCLUDED.is_active,
  updated_at = EXCLUDED.updated_at;

