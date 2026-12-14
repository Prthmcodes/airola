-- Giveaway relaunch (14 Dec 2026 to 12 Jan 2027, 30 days): one winner, a free 1-bed Standard Turnover.
--
-- Supersedes 20261115000000_giveaway_relaunch.sql, which was never applied: on 14 Dec 2026 the live
-- giveaway_entries table had only id, name, phone, email, experience, wants_offers and created_at, so the site's
-- inserts (which also send area, terms_accepted, story_publish_ok and campaign) could not succeed.
-- Everything here is idempotent and additive: existing rows are not changed or deleted.
--
-- Window mirrors config/promos.ts. Update both together when you relaunch:
--   GIVEAWAY_STARTS_AT = 2026-12-14T00:00:00+00:00
--   GIVEAWAY_ENDS_AT   = 2027-01-12T23:59:00+00:00
--   GIVEAWAY_CAMPAIGN  = giveaway-2026-12

-- 1. Columns the entry form sends. Nullable, so existing rows stay as they are.
alter table public.giveaway_entries add column if not exists campaign text;
alter table public.giveaway_entries add column if not exists area text
  check (area is null or char_length(area) <= 60);
alter table public.giveaway_entries add column if not exists story_publish_ok boolean;
alter table public.giveaway_entries add column if not exists terms_accepted boolean;

alter table public.giveaway_entries alter column story_publish_ok set default false;
alter table public.giveaway_entries alter column terms_accepted set default false;

comment on column public.giveaway_entries.campaign is 'Which giveaway the entry belongs to, e.g. giveaway-2026-12.';
comment on column public.giveaway_entries.story_publish_ok is 'Agreed that Airola may publish an anonymised version of their story.';
comment on column public.giveaway_entries.terms_accepted is 'Confirmed they read the terms and privacy notice and are 18 or over.';

-- 2. One entry per person per giveaway (same email, ignoring case).
create unique index if not exists giveaway_entries_one_per_email_per_campaign
  on public.giveaway_entries (campaign, lower(email))
  where campaign is not null;

-- 3. Close guard: reject entries outside the window (database clock, not the visitor's browser), require the
-- terms box and an email, and stamp the campaign so it can't be forged from the browser.
create or replace function public.giveaway_entries_window_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  -- Matches GIVEAWAY_STARTS_AT in config/promos.ts.
  opens_at  timestamptz := '2026-12-14 00:00:00+00';
  -- Matches GIVEAWAY_ENDS_AT in config/promos.ts.
  closes_at timestamptz := '2027-01-12 23:59:00+00';
begin
  if now() < opens_at or now() > closes_at then
    raise exception 'Giveaway entries are closed'
      using errcode = 'P0001';
  end if;
  if new.terms_accepted is distinct from true then
    raise exception 'Entrants must accept the terms and confirm they are 18 or over'
      using errcode = 'P0001';
  end if;
  if coalesce(trim(new.email), '') = '' then
    raise exception 'An email address is required'
      using errcode = 'P0001';
  end if;
  -- Matches GIVEAWAY_CAMPAIGN in config/promos.ts.
  new.campaign := 'giveaway-2026-12';
  return new;
end;
$$;

drop trigger if exists giveaway_entries_window_guard on public.giveaway_entries;

create trigger giveaway_entries_window_guard
  before insert on public.giveaway_entries
  for each row
  execute function public.giveaway_entries_window_guard();
