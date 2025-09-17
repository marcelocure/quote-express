import express from 'express';
import { db, quotes } from './dist/db/index.js';

const app = express();
app.use(express.json());

app.post('/debug', async (req, res) => {
  try {
    console.log('Request body:', req.body);
    const { description, author, category, targetValue, startDate, endDate } = req.body;
    
    console.log('Extracted values:', { description, author, category, targetValue, startDate, endDate });
    
    const newQuote = await db.insert(quotes).values({
      description,
      author,
      category,
      targetValue,
      startDate: startDate || null,
      endDate: endDate || null
    }).returning();
    
    console.log('Insert successful:', newQuote);
    res.json(newQuote[0]);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(3001, () => {
  console.log('Debug server running on port 3001');
});
