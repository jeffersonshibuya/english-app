-- my_family_id(): the family of the signed-in parent (a family can have several parents).
-- Used by every access rule (RLS). SECURITY DEFINER so it can read family_members
-- without going through that table's own rules (avoids a loop). plpgsql so it can be
-- created before the family_members table (next migration).
CREATE OR REPLACE FUNCTION public.my_family_id() RETURNS uuid
LANGUAGE plpgsql STABLE SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
BEGIN
  RETURN (SELECT m.family_id FROM public.family_members m WHERE m.auth_subject = auth.user_id());
END;
$$;--> statement-breakpoint
REVOKE ALL ON FUNCTION public.my_family_id() FROM PUBLIC;--> statement-breakpoint
GRANT EXECUTE ON FUNCTION public.my_family_id() TO authenticated;
