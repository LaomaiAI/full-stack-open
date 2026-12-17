import patients from '../data/patients';
import { Entry, NewEntry, NewPatient, NonSensitivePatient, Patient } from '../types';
import { v1 as uuid } from 'uuid';

const getNonSensitiveEntries = (): NonSensitivePatient[] =>
  patients.map(({ id, name, dateOfBirth, gender, occupation }) => ({ id, name, dateOfBirth, gender, occupation }));

const getById = (id: string): Patient | undefined => patients.find(p => p.id === id);

const addPatient = (entry: NewPatient): Patient => {
  const newPatient: Patient = { id: uuid(), ...entry };
  patients.push(newPatient);
  return newPatient;
};

const addEntry = (patientId: string, entry: NewEntry): Entry | undefined => {
  const patient = getById(patientId);
  if (!patient) return undefined;
  const newEntry: Entry = { id: uuid(), ...entry } as Entry;
  patient.entries.push(newEntry);
  return newEntry;
};

export default { getNonSensitiveEntries, getById, addPatient, addEntry };
