import z from 'zod';

export const QuoteItemSchema = z.object({
    description: z.string().min(1, 'Description is required'),
    category: z.string().optional(),
    quantity: z.number().positive('Quantity must be positive'),
    unit: z.string().min(1, 'Unit is required'),
  });

export const QuoteSchema = z.object({
  description: z.string().min(1, 'Description is required'),
  author: z.string().min(1, 'Author is required'),
  targetValue: z.number().positive('Target value must be positive'),
  startDate: z.string().transform((str) => new Date(str)),
  endDate: z.string().transform((str) => new Date(str)),
  quoteItems: z.array(QuoteItemSchema)
});

export const CreateQuoteSchema = QuoteSchema;
export const CreateQuoteItemSchema = QuoteItemSchema;
export const UpdateQuoteSchema = QuoteSchema.partial();
export const UpdateQuoteItemSchema = QuoteItemSchema.partial();

export type Quote = z.infer<typeof QuoteSchema>;
export type CreateQuote = z.infer<typeof CreateQuoteSchema>;
export type UpdateQuote = z.infer<typeof UpdateQuoteSchema>;
export type QuoteItem = z.infer<typeof QuoteItemSchema>;
export type CreateQuoteItem = z.infer<typeof CreateQuoteItemSchema>;
export type UpdateQuoteItem = z.infer<typeof UpdateQuoteItemSchema>;