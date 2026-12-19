// English Quest: database for syncing progress between devices (Neon Postgres, via Drizzle).
// Change this file, then run `npm run db:generate` (creates a new migration in db/migrations)
// and `npm run db:migrate` (applies it to the database in DATABASE_URL).
//
// How it works: each device keeps what the child did as records ("events") and sends them
// when online. The database only stores the records; each device builds the progress from them.
// Minimal child data: nickname, emoji avatar and progress. No full name, photo or birth date.
import { pgTable, pgPolicy, uuid, text, jsonb, timestamp, bigserial, index, check } from 'drizzle-orm/pg-core'
import { sql } from 'drizzle-orm'
import { authenticatedRole } from 'drizzle-orm/neon'

// Access rules (Row Level Security), checked by Postgres on every Data API call.
// auth.user_id() is the signed-in parent's id from the Neon Auth token.
// my_family_id() (migration 0003) is the family that parent belongs to.
// A family sees and writes only its own rows; nobody can see another family.
const me = sql`(select auth.user_id())`
const fam = sql`(select my_family_id())`
const myFamily = sql`family_id = ${fam}`

// A family. authSubject is the parent who created it (Neon Auth user id, filled in by the
// database from the login token). A parent creates a family only if not in one yet.
// Passwords are never stored here.
export const families = pgTable(
  'families',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    authSubject: text('auth_subject').notNull().default(sql`auth.user_id()`),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  () => [
    pgPolicy('families_own_select', { for: 'select', to: authenticatedRole, using: sql`id = ${fam}` }),
    pgPolicy('families_own_insert', { for: 'insert', to: authenticatedRole, withCheck: sql`auth_subject = ${me} and ${fam} is null` }),
  ]
)

// Parents of a family (for example mother and father, each with their own Google account).
// The creator is added by the database (trigger in migration 0005); another parent joins
// with an invite code: the client sends only invite_code and the database fills in the rest.
// Each parent is in one family at most.
export const familyMembers = pgTable(
  'family_members',
  {
    authSubject: text('auth_subject').primaryKey().default(sql`auth.user_id()`),
    familyId: uuid('family_id').notNull().references(() => families.id, { onDelete: 'cascade' }),
    email: text('email'), // from the login token, to show who is in the family
    inviteCode: text('invite_code'),
    joinedAt: timestamp('joined_at', { withTimezone: true }).notNull().defaultNow(),
  },
  () => [
    pgPolicy('members_family_select', { for: 'select', to: authenticatedRole, using: myFamily }),
    pgPolicy('members_join_insert', { for: 'insert', to: authenticatedRole, withCheck: sql`auth_subject = ${me}` }),
  ]
)

// Invite codes: a parent creates one and gives it to the other parent (valid 48 hours, once).
// The database fills in every column (trigger in migration 0005), the client sends {}.
export const invites = pgTable(
  'invites',
  {
    code: text('code').primaryKey().default(sql`upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))`),
    familyId: uuid('family_id').notNull().default(sql`my_family_id()`).references(() => families.id, { onDelete: 'cascade' }),
    createdBy: text('created_by').notNull().default(sql`auth.user_id()`),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull().default(sql`now() + interval '48 hours'`),
    email: text('email'), // optional: the invited parent's Google e-mail (joins by itself on first sign-in)
    usedBy: text('used_by'),
    usedAt: timestamp('used_at', { withTimezone: true }),
  },
  () => [
    pgPolicy('invites_family_select', { for: 'select', to: authenticatedRole, using: myFamily }),
    pgPolicy('invites_family_insert', { for: 'insert', to: authenticatedRole, withCheck: sql`${myFamily} and created_by = ${me}` }),
    // a parent can cancel an invite of the family that was not used yet (e.g. a wrong e-mail)
    pgPolicy('invites_family_delete', { for: 'delete', to: authenticatedRole, using: sql`${myFamily} and used_by is null` }),
  ]
)

// Devices that signed in to the family account.
export const devices = pgTable('devices', {
  id: text('id').primaryKey(), // created on the device
  familyId: uuid('family_id').notNull().references(() => families.id, { onDelete: 'cascade' }),
  label: text('label'), // e.g. "iPhone", "PC da sala"
  lastSeen: timestamp('last_seen', { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, () => [
  pgPolicy('devices_family_select', { for: 'select', to: authenticatedRole, using: myFamily }),
  pgPolicy('devices_family_insert', { for: 'insert', to: authenticatedRole, withCheck: myFamily }),
  pgPolicy('devices_family_update', { for: 'update', to: authenticatedRole, using: myFamily, withCheck: myFamily }),
])

export const EVENT_KINDS = ['profile', 'earn', 'spend', 'stars', 'add', 'map', 'set', 'settings', 'removed']

// Records sent by devices. Never changed, only added.
//   id: created on the device, so sending the same record again changes nothing
//   seq: arrival order; a device asks for "what came after seq X"
//   profileId: the child's local profile id (e.g. "p1734567890123"); null for family records
//   clientAt: time on the device, to break ties (the most recent change wins)
export const events = pgTable(
  'events',
  {
    seq: bigserial('seq', { mode: 'number' }).primaryKey(),
    id: uuid('id').notNull().unique(),
    familyId: uuid('family_id').notNull().references(() => families.id, { onDelete: 'cascade' }),
    deviceId: text('device_id').notNull(),
    profileId: text('profile_id'),
    kind: text('kind').notNull(),
    data: jsonb('data').notNull(),
    clientAt: timestamp('client_at', { withTimezone: true }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index('events_family_seq').on(t.familyId, t.seq),
    check('events_kind', sql.raw(`kind IN (${EVENT_KINDS.map((k) => `'${k}'`).join(', ')})`)),
    // records are only added and read, never changed or deleted
    pgPolicy('events_family_select', { for: 'select', to: authenticatedRole, using: myFamily }),
    pgPolicy('events_family_insert', { for: 'insert', to: authenticatedRole, withCheck: myFamily }),
  ]
)
