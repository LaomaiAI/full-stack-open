import express from 'express';
import patientService from '../services/patientService';
import { toNewEntry, toNewPatient } from '../utils/validation';
import { ZodError } from 'zod';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(patientService.getNonSensitiveEntries());
});

router.get('/:id', (req, res) => {
  const patient = patientService.getById(req.params.id);
  if (patient) {
    res.json(patient);
  } else {
    res.sendStatus(404);
  }
});

router.post('/', (req, res) => {
  try {
    const newPatient = toNewPatient(req.body);
    res.json(patientService.addPatient(newPatient));
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      res.status(400).json({ error: error.issues });
    } else {
      res.status(400).json({ error: 'unknown error' });
    }
  }
});

router.post('/:id/entries', (req, res) => {
  try {
    const newEntry = toNewEntry(req.body);
    const added = patientService.addEntry(req.params.id, newEntry);
    if (added) {
      res.json(added);
    } else {
      res.sendStatus(404);
    }
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      res.status(400).json({ error: error.issues });
    } else {
      res.status(400).json({ error: 'unknown error' });
    }
  }
});

export default router;
