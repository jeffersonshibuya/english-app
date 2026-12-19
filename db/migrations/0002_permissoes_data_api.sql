-- Permissions for the Neon Data API role "authenticated" (signed-in parents).
-- Only what the app needs: read and add records. Nothing is updated or deleted
-- through the Data API (except a device's label and last_seen). RLS policies
-- (migration 0001) limit every row to the parent's own family.
-- Needs the Data API enabled with Neon Auth first (it creates the role and auth.user_id()).
GRANT USAGE ON SCHEMA public TO authenticated;--> statement-breakpoint
REVOKE ALL ON families, devices, events FROM authenticated;--> statement-breakpoint
GRANT SELECT, INSERT ON families TO authenticated;--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE (label, last_seen) ON devices TO authenticated;--> statement-breakpoint
GRANT SELECT, INSERT ON events TO authenticated;--> statement-breakpoint
GRANT USAGE, SELECT ON SEQUENCE events_seq_seq TO authenticated;
