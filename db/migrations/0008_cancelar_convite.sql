CREATE POLICY "invites_family_delete" ON "invites" AS PERMISSIVE FOR DELETE TO "authenticated" USING (family_id = (select my_family_id()) and used_by is null);--> statement-breakpoint
GRANT DELETE ON invites TO authenticated;
