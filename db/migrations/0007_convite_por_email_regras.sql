-- Invite by e-mail: a parent invites another parent's Google e-mail. When that person signs in
-- with that Google account for the first time (and has no family yet), they join by themselves.
-- The invite also keeps its code, so it can be sent as a link (works even if they already have a family).

-- New invite: the database decides every value except the optional e-mail.
CREATE OR REPLACE FUNCTION public.eq_invite_new() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
BEGIN
  NEW.code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
  NEW.family_id := public.my_family_id();
  NEW.created_by := auth.user_id();
  NEW.email := nullif(lower(trim(coalesce(NEW.email, ''))), '');
  NEW.expires_at := now() + CASE WHEN NEW.email IS NULL THEN interval '48 hours' ELSE interval '7 days' END;
  NEW.used_by := NULL;
  NEW.used_at := NULL;
  IF NEW.family_id IS NULL THEN
    RAISE EXCEPTION 'no family' USING ERRCODE = '22023';
  END IF;
  IF NEW.email IS NOT NULL AND NEW.email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RAISE EXCEPTION 'invalid email' USING ERRCODE = '22023';
  END IF;
  RETURN NEW;
END;
$$;--> statement-breakpoint

-- Joining a family: with a valid code, or (no code) with an invite for the e-mail in the login token.
CREATE OR REPLACE FUNCTION public.eq_member_join() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
DECLARE
  inv public.invites%ROWTYPE;
  mail text := lower(public.eq_token_email());
BEGIN
  IF pg_trigger_depth() > 1 AND NEW.invite_code IS NULL
     AND current_setting('eq.new_family', true) = NEW.family_id::text THEN
    RETURN NEW;
  END IF;
  IF auth.user_id() IS NULL THEN
    RAISE EXCEPTION 'invalid invite' USING ERRCODE = '22023';
  END IF;
  IF nullif(trim(coalesce(NEW.invite_code, '')), '') IS NOT NULL THEN
    SELECT * INTO inv FROM public.invites
     WHERE code = upper(trim(NEW.invite_code))
       AND used_by IS NULL AND expires_at > now()
     FOR UPDATE;
  ELSIF mail IS NOT NULL THEN
    -- by e-mail: only for someone who is not in a family yet
    IF EXISTS (SELECT 1 FROM public.family_members WHERE auth_subject = auth.user_id()) THEN
      RAISE EXCEPTION 'invalid invite' USING ERRCODE = '22023';
    END IF;
    SELECT * INTO inv FROM public.invites
     WHERE email = mail AND used_by IS NULL AND expires_at > now()
     ORDER BY expires_at DESC LIMIT 1
     FOR UPDATE;
  END IF;
  IF inv.code IS NULL THEN
    RAISE EXCEPTION 'invalid invite' USING ERRCODE = '22023';
  END IF;
  UPDATE public.invites SET used_by = auth.user_id(), used_at = now() WHERE code = inv.code;
  -- leaving the previous family (its data stays there)
  DELETE FROM public.family_members WHERE auth_subject = auth.user_id();
  NEW.auth_subject := auth.user_id();
  NEW.family_id := inv.family_id;
  NEW.invite_code := inv.code;
  NEW.email := public.eq_token_email();
  NEW.joined_at := now();
  RETURN NEW;
END;
$$;
