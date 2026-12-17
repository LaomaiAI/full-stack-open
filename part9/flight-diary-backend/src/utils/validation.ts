import { z } from 'zod';
import { NewDiaryEntry, Visibility, Weather } from '../types';

export const newEntrySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  weather: z.nativeEnum(Weather),
  visibility: z.nativeEnum(Visibility),
  comment: z.string().optional().default('')
});

export const toNewDiaryEntry = (object: unknown): NewDiaryEntry => newEntrySchema.parse(object);
