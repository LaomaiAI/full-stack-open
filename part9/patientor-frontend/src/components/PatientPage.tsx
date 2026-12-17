import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Diagnosis, NewEntry, Patient } from '../types';
import { createEntry, getDiagnoses, getPatient } from '../services/patientService';
import EntryDetails from './EntryDetails';
import AddEntryForm from './AddEntryForm';

const PatientPage = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    getPatient(id).then(setPatient).catch(() => setError('Patient not found'));
    getDiagnoses().then(setDiagnoses).catch(() => undefined);
  }, [id]);

  if (!patient) return <p>{error || 'loading...'}</p>;

  const addEntry = async (entry: NewEntry) => {
    try {
      const added = await createEntry(patient.id, entry);
      setPatient({ ...patient, entries: patient.entries.concat(added) });
      setError('');
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        setError(JSON.stringify(e.response?.data ?? e.message));
      } else {
        setError('Unknown error');
      }
    }
  };

  return (
    <div>
      <h2>{patient.name}</h2>
      <p>ssn: {patient.ssn}</p>
      <p>occupation: {patient.occupation}</p>
      <p>gender: {patient.gender}</p>
      <p>date of birth: {patient.dateOfBirth}</p>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <AddEntryForm diagnoses={diagnoses} onAdd={addEntry} />
      <h3>entries</h3>
      {patient.entries.map(entry => (
        <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
      ))}
    </div>
  );
};

export default PatientPage;
