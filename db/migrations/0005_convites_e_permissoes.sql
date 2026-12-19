-- Families with several parents: triggers, Data API permissions and existing data.
-- Every trigger is SECURITY DEFINER with a fixed search_path; clients never choose
-- the family, the invite owner or the expiry date.

-- The signed-in parent's e-mail from the login token, if the token has it (only to show it).
CREATE OR REPLACE FUNCTION public.eq_token_email() RETURNS text
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
BEGIN
  RETURN auth.session() ->> 'email';
EXCEPTION WHEN OTHERS THEN
  RETURN NULL;
END;
$$;--> statement-breakpoint
REVOKE ALL ON FUNCTION public.eq_token_email() FROM PUBLIC;--> statement-breakpoint

-- Whoever creates a family becomes its first parent.
CREATE OR REPLACE FUNCTION public.eq_family_created() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
BEGIN
  PERFORM set_config('eq.new_family', NEW.id::text, true);
  INSERT INTO public.family_members (auth_subject, family_id, email)
  VALUES (NEW.auth_subject, NEW.id, public.eq_token_email());
  PERFORM set_config('eq.new_family', '', true);
  RETURN NEW;
END;
$$;--> statement-breakpoint
REVOKE ALL ON FUNCTION public.eq_family_created() FROM PUBLIC;--> statement-breakpoint
CREATE TRIGGER families_add_creator AFTER INSERT ON public.families
FOR EACH ROW EXECUTE FUNCTION public.eq_family_created();--> statement-breakpoint

-- Joining a family: only with a valid invite code (unused, not expired).
-- The creator's own row (from the trigger above) is the only insert without a code.
CREATE OR REPLACE FUNCTION public.eq_member_join() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
DECLARE
  inv public.invites%ROWTYPE;
BEGIN
  IF pg_trigger_depth() > 1 AND NEW.invite_code IS NULL
     AND current_setting('eq.new_family', true) = NEW.family_id::text THEN
    RETURN NEW;
  END IF;
  SELECT * INTO inv FROM public.invites
   WHERE code = upper(trim(coalesce(NEW.invite_code, '')))
     AND used_by IS NULL AND expires_at > now()
   FOR UPDATE;
  IF NOT FOUND OR auth.user_id() IS NULL THEN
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
$$;--> statement-breakpoint
REVOKE ALL ON FUNCTION public.eq_member_join() FROM PUBLIC;--> statement-breakpoint
CREATE TRIGGER family_members_join BEFORE INSERT ON public.family_members
FOR EACH ROW EXECUTE FUNCTION public.eq_member_join();--> statement-breakpoint

-- New invite: the database decides every value.
CREATE OR REPLACE FUNCTION public.eq_invite_new() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
BEGIN
  NEW.code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
  NEW.family_id := public.my_family_id();
  NEW.created_by := auth.user_id();
  NEW.expires_at := now() + interval '48 hours';
  NEW.used_by := NULL;
  NEW.used_at := NULL;
  IF NEW.family_id IS NULL THEN
    RAISE EXCEPTION 'no family' USING ERRCODE = '22023';
  END IF;
  RETURN NEW;
END;
$$;--> statement-breakpoint
REVOKE ALL ON FUNCTION public.eq_invite_new() FROM PUBLIC;--> statement-breakpoint
CREATE TRIGGER invites_new BEFORE INSERT ON public.invites
FOR EACH ROW EXECUTE FUNCTION public.eq_invite_new();--> statement-breakpoint

-- Families that already exist: their creator is their first parent.
ALTER TABLE public.family_members DISABLE TRIGGER family_members_join;--> statement-breakpoint
INSERT INTO public.family_members (auth_subject, family_id)
SELECT DISTINCT ON (auth_subject) auth_subject, id FROM public.families ORDER BY auth_subject, created_at
ON CONFLICT (auth_subject) DO NOTHING;--> statement-breakpoint
ALTER TABLE public.family_members ENABLE TRIGGER family_members_join;--> statement-breakpoint

-- Data API permissions (role "authenticated"); RLS limits rows to the parent's family.
REVOKE ALL ON family_members, invites FROM authenticated;--> statement-breakpoint
GRANT SELECT, INSERT (invite_code) ON family_members TO authenticated;--> statement-breakpoint
GRANT SELECT, INSERT ON invites TO authenticated;
