import { pgTable, text, serial, decimal, timestamp, integer } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const quotes = pgTable('quote', {
  id: serial('id').primaryKey(),
  description: text('description').notNull(),
  author: text('author').notNull(),
  targetValue: decimal('target_value', { precision: 10, scale: 2 }).notNull(),
  startDate: timestamp('start_date'),
  endDate: timestamp('end_date'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at'),
});

export const quote_item = pgTable('quote_item', {
  id: serial('id').primaryKey(),
  quoteId: integer('quote_id').references(() => quotes.id),
  description: text('description').notNull(),
  category: text('category').notNull(),
  quantity: integer('quantity').notNull(),
  unit: text('unit').notNull()
});

export type Quote = typeof quotes.$inferSelect;
export type NewQuote = typeof quotes.$inferInsert;

export type QuoteItem = typeof quote_item.$inferSelect;
export type NewQuoteItem = typeof quote_item.$inferInsert;