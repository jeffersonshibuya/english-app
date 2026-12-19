CREATE TABLE "family_members" (
	"auth_subject" text PRIMARY KEY DEFAULT auth.user_id() NOT NULL,
	"family_id" uuid NOT NULL,
	"email" text,
	"invite_code" text,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "family_members" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "invites" (
	"code" text PRIMARY KEY DEFAULT upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)) NOT NULL,
	"family_id" uuid DEFAULT my_family_id() NOT NULL,
	"created_by" text DEFAULT auth.user_id() NOT NULL,
	"expires_at" timestamp with time zone DEFAULT now() + interval '48 hours' NOT NULL,
	"used_by" text,
	"used_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "invites" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "families" DROP CONSTRAINT "families_auth_subject_unique";--> statement-breakpoint
ALTER TABLE "family_members" ADD CONSTRAINT "family_members_family_id_families_id_fk" FOREIGN KEY ("family_id") REFERENCES "public"."families"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invites" ADD CONSTRAINT "invites_family_id_families_id_fk" FOREIGN KEY ("family_id") REFERENCES "public"."families"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE POLICY "members_family_select" ON "family_members" AS PERMISSIVE FOR SELECT TO "authenticated" USING (family_id = (select my_family_id()));--> statement-breakpoint
CREATE POLICY "members_join_insert" ON "family_members" AS PERMISSIVE FOR INSERT TO "authenticated" WITH CHECK (auth_subject = (select auth.user_id()));--> statement-breakpoint
CREATE POLICY "invites_family_select" ON "invites" AS PERMISSIVE FOR SELECT TO "authenticated" USING (family_id = (select my_family_id()));--> statement-breakpoint
CREATE POLICY "invites_family_insert" ON "invites" AS PERMISSIVE FOR INSERT TO "authenticated" WITH CHECK (family_id = (select my_family_id()) and created_by = (select auth.user_id()));--> statement-breakpoint
ALTER POLICY "devices_family_select" ON "devices" TO authenticated USING (family_id = (select my_family_id()));--> statement-breakpoint
ALTER POLICY "devices_family_insert" ON "devices" TO authenticated WITH CHECK (family_id = (select my_family_id()));--> statement-breakpoint
ALTER POLICY "devices_family_update" ON "devices" TO authenticated USING (family_id = (select my_family_id())) WITH CHECK (family_id = (select my_family_id()));--> statement-breakpoint
ALTER POLICY "events_family_select" ON "events" TO authenticated USING (family_id = (select my_family_id()));--> statement-breakpoint
ALTER POLICY "events_family_insert" ON "events" TO authenticated WITH CHECK (family_id = (select my_family_id()));--> statement-breakpoint
ALTER POLICY "families_own_select" ON "families" TO authenticated USING (id = (select my_family_id()));--> statement-breakpoint
ALTER POLICY "families_own_insert" ON "families" TO authenticated WITH CHECK (auth_subject = (select auth.user_id()) and (select my_family_id()) is null);