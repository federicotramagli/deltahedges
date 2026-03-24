INSERT INTO auth.users (id, email)
VALUES ('4068effa-969b-40e2-85d0-5e83a90d104b', 'dev@deltahedge.local')
ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, updated_at = now();

INSERT INTO proxy_pool (id, ip_address, country_code, provider, status, assigned_user_id)
VALUES ('11111111-1111-1111-1111-111111111111', '10.10.10.10', 'IT', 'dev-seed', 'AVAILABLE', NULL)
ON CONFLICT (ip_address) DO NOTHING;

INSERT INTO subscriptions (
  id, user_id, stripe_customer_id, stripe_subscription_id, billing_country,
  plan_name, cadence, renewal_date, status
)
VALUES (
  '22222222-2222-2222-2222-222222222222',
  '4068effa-969b-40e2-85d0-5e83a90d104b',
  'cus_dev_deltahedge',
  'sub_dev_deltahedge',
  'IT',
  'Pro',
  'Mensile',
  now() + interval '30 days',
  'ACTIVE'
)
ON CONFLICT (stripe_subscription_id) DO UPDATE SET
  billing_country = EXCLUDED.billing_country,
  plan_name = EXCLUDED.plan_name,
  cadence = EXCLUDED.cadence,
  renewal_date = EXCLUDED.renewal_date,
  status = EXCLUDED.status,
  updated_at = now();

INSERT INTO subscription_seats (id, subscription_id, user_id, seat_number, status)
SELECT gen_random_uuid(), '22222222-2222-2222-2222-222222222222', '4068effa-969b-40e2-85d0-5e83a90d104b', n, 'ACTIVE'
FROM generate_series(1, 8) AS n
ON CONFLICT (subscription_id, seat_number) DO NOTHING;

INSERT INTO user_profiles (user_id, billing_country, proxy_id, metaapi_region, status)
VALUES (
  '4068effa-969b-40e2-85d0-5e83a90d104b',
  'IT',
  '11111111-1111-1111-1111-111111111111',
  'new-york',
  'ACTIVE'
)
ON CONFLICT (user_id) DO UPDATE SET
  billing_country = EXCLUDED.billing_country,
  proxy_id = EXCLUDED.proxy_id,
  metaapi_region = EXCLUDED.metaapi_region,
  status = EXCLUDED.status,
  updated_at = now();
