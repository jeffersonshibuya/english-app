// English Quest: database for syncing progress between devices (Neon Postgres, via Drizzle).
// Change this file, then run `npm run db:generate` (creates a new migration in db/migrations)
// and `npm run db:migrate` (applies it to the database in DATABASE_URL).
//
// How it works: each device keeps what the child did as records ("events") and sends them
// when online. The database only stores the records; each device builds the progress from them.
// Minimal child data: nickname, emoji avatar and progress. No full name, photo or birth date.
import { pgTable, uuid, text, jsonb, timestamp, bigserial, index, check } from 'drizzle-orm/pg-core'
import { sql } from 'drizzle-orm'

// One family = one parent account. authSubject is the user id from the login service
// (for example the Amazon Cognito "sub"). Passwords are never stored here.
export const families = pgTable('families', {
  id: uuid('id').primaryKey().defaultRandom(),
  authSubject: text('auth_subject').notNull().unique(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

// Devices that signed in to the family account.
export const devices = pgTable('devices', {
  id: text('id').primaryKey(), // created on the device
  familyId: uuid('family_id').notNull().references(() => families.id, { onDelete: 'cascade' }),
  label: text('label'), // e.g. "iPhone", "PC da sala"
  lastSeen: timestamp('last_seen', { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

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
  ]
)
