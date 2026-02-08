import express from 'express';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

router.post('/', async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .ilike('topic', `%${question}%`)
      .single();

    if (error || !data) {
      return res.status(404).json({ error: 'No matching resources found' });
    }

    res.json({
      answer: `Here is a simple explanation of ${question}.`,
      resources: {
        ppt: data.ppt_url,
        video: data.video_url
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;