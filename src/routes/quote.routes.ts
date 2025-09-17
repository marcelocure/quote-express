import express, { type Response, type Request } from 'express';
import { db, quotes, quote_item, type QuoteItem } from '../db/index.js';
import { eq } from 'drizzle-orm';
import { DateTime } from 'luxon';
import { CreateQuoteItemSchema, CreateQuoteSchema, UpdateQuoteSchema } from '../schemas/quote.schema.js';

const router = express.Router();

// Get all quotes
router.get('', async (req: Request, res: Response) => {
  try {
    const allQuotes = await db.select().from(quotes);
    res.json(allQuotes);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to retrieve quotes',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Get quote by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id!);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid quote ID' });
    }

    const quote = await db.select().from(quotes).where(eq(quotes.id, id));
    
    if (quote.length === 0) {
      return res.status(404).json({ error: 'Quote not found' });
    }

    res.json(quote[0]);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to retrieve quote',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Get quote by ID
router.get('/:id/items', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id!);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid quote ID' });
    }

    const quote_items: QuoteItem[] = await db.select().from(quote_item).where(eq(quote_item.quoteId, id));
    
    if (quote_items.length === 0) {
      return res.status(404).json({ error: 'Quote not found' });
    }

    res.json(quote_items);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to retrieve quote',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

router.post('', async (req: Request, res: Response) => {
  try {
    CreateQuoteSchema.parse(req.body);
    const { description, author, targetValue, startDate, endDate, quoteItems } = req.body;

    const newQuote = await db.insert(quotes).values({
        description,
        author,
        targetValue,
        startDate: formatDate(startDate),
        endDate: formatDate(endDate)
      }).returning();
    
    quoteItems.forEach(async (item : any) => {
      CreateQuoteItemSchema.parse(item);
      await db.insert(quote_item).values({
        ...item,
        quoteId: newQuote?.[0]?.id,
      });
    });

    res.status(201).json(newQuote[0]);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to create quote',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

const formatDate = (dateString: string) => {
  const utcDate = DateTime.fromSQL(dateString, { zone: 'utc' });
  const saoPauloDate = utcDate.setZone('America/Sao_Paulo');
  return saoPauloDate.toJSDate();
}

// Update quote
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id!);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid quote ID' });
    }

    UpdateQuoteSchema.parse(req.body);
    const { description, author, targetValue, startDate, endDate } = req.body;

    const updatedQuote = await db.update(quotes)
      .set({
        description,
        author,
        targetValue,
        startDate: formatDate(startDate),
        endDate: formatDate(endDate),
        updatedAt: new Date()
      })
      .where(eq(quotes.id, id))
      .returning();

    if (updatedQuote.length === 0) {
      return res.status(404).json({ error: 'Quote not found' });
    }

    res.json(updatedQuote[0]);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to update quote',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Delete quote
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id!);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid quote ID' });
    }

    const deletedQuote = await db.delete(quotes)
      .where(eq(quotes.id, id))
      .returning();

    if (deletedQuote.length === 0) {
      return res.status(404).json({ error: 'Quote not found' });
    }

    res.json({ message: 'Quote deleted successfully' });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to delete quote',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;