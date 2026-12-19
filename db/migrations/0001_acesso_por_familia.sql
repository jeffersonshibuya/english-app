ALTER TABLE "devices" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "events" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "families" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "families" ALTER COLUMN "auth_subject" SET DEFAULT auth.user_id();--> statement-breakpoint
CREATE POLICY "devices_family_select" ON "devices" AS PERMISSIVE FOR SELECT TO "authenticated" USING (family_id in (select id from families where auth_subject = (select auth.user_id())));--> statement-breakpoint
CREATE POLICY "devices_family_insert" ON "devices" AS PERMISSIVE FOR INSERT TO "authenticated" WITH CHECK (family_id in (select id from families where auth_subject = (select auth.user_id())));--> statement-breakpoint
CREATE POLICY "devices_family_update" ON "devices" AS PERMISSIVE FOR UPDATE TO "authenticated" USING (family_id in (select id from families where auth_subject = (select auth.user_id()))) WITH CHECK (family_id in (select id from families where auth_subject = (select auth.user_id())));--> statement-breakpoint
CREATE POLICY "events_family_select" ON "events" AS PERMISSIVE FOR SELECT TO "authenticated" USING (family_id in (select id from families where auth_subject = (select auth.user_id())));--> statement-breakpoint
CREATE POLICY "events_family_insert" ON "events" AS PERMISSIVE FOR INSERT TO "authenticated" WITH CHECK (family_id in (select id from families where auth_subject = (select auth.user_id())));--> statement-breakpoint
CREATE POLICY "families_own_select" ON "families" AS PERMISSIVE FOR SELECT TO "authenticated" USING (auth_subject = (select auth.user_id()));--> statement-breakpoint
CREATE POLICY "families_own_insert" ON "families" AS PERMISSIVE FOR INSERT TO "authenticated" WITH CHECK (auth_subject = (select auth.user_id()));