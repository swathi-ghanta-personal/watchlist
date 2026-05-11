import { pgTable, serial, text, timestamp, integer } from 'drizzle-orm/pg-core';
import { user } from './auth.schema';

export const movie = pgTable('movie', {
	id: serial('id').primaryKey(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id, { onDelete: 'cascade' }),
	title: text('title').notNull(),
	rating: integer('rating'),
	createdAt: timestamp('created_at').defaultNow().notNull()
});

export * from './auth.schema';
