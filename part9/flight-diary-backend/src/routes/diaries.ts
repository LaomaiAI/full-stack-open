import express from 'express';
import diaryService from '../services/diaryService';
import { toNewDiaryEntry } from '../utils/validation';
import { ZodError } from 'zod';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(diaryService.getNonSensitiveEntries());
});

router.get('/:id', (req, res) => {
  const entry = diaryService.findById(Number(req.params.id));
  if (entry) {
    res.json(entry);
  } else {
    res.sendStatus(404);
  }
});

router.post('/', (req, res) => {
  try {
    const newEntry = toNewDiaryEntry(req.body);
    res.json(diaryService.addEntry(newEntry));
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      res.status(400).json({ error: error.issues });
    } else {
      res.status(400).json({ error: 'unknown error' });
    }
  }
});

export default router;
