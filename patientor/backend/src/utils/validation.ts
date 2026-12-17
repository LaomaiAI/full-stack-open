import { z } from 'zod';
import type { NewEntry, NewPatient } from '../types';
import { Gender, HealthCheckRating } from '../types';

export const newPatientSchema = z.object({
  name: z.string().min(1),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  ssn: z.string().min(1),
  gender: z.nativeEnum(Gender),
  occupation: z.string().min(1)
});

export const toNewPatient = (object: unknown): NewPatient => {
  const parsed = newPatientSchema.parse(object);
  return { ...parsed, entries: [] };
};

const baseEntrySchema = z.object({
  description: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  specialist: z.string().min(1),
  diagnosisCodes: z.array(z.string()).optional()
});

export const newEntrySchema = z.discriminatedUnion('type', [
  baseEntrySchema.extend({
    type: z.literal('HealthCheck'),
    healthCheckRating: z.nativeEnum(HealthCheckRating)
  }),
  baseEntrySchema.extend({
    type: z.literal('Hospital'),
    discharge: z.object({
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      criteria: z.string().min(1)
    })
  }),
  baseEntrySchema.extend({
    type: z.literal('OccupationalHealthcare'),
    employerName: z.string().min(1),
    sickLeave: z.object({
      startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
    }).optional()
  })
]);

export const toNewEntry = (object: unknown): NewEntry => newEntrySchema.parse(object);
