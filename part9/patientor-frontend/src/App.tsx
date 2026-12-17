import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import axios from 'axios';
import { Gender, Patient, PatientFormValues } from './types';
import { createPatient, getPatients } from './services/patientService';
import PatientPage from './components/PatientPage';

const PatientListPage = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [ssn, setSsn] = useState('');
  const [gender, setGender] = useState<Gender>(Gender.Other);
  const [occupation, setOccupation] = useState('');

  useEffect(() => {
    getPatients().then(setPatients).catch(() => setError('Failed to fetch patients'));
  }, []);

  const addPatient = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    const values: PatientFormValues = { name, dateOfBirth, ssn, gender, occupation };
    try {
      const added = await createPatient(values);
      setPatients(patients.concat(added));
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
      <h2>Patient list</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={addPatient}>
        <div>name <input value={name} onChange={e => setName(e.target.value)} /></div>
        <div>date of birth <input type="date" value={dateOfBirth} onChange={e => setDateOfBirth(e.target.value)} /></div>
        <div>ssn <input value={ssn} onChange={e => setSsn(e.target.value)} /></div>
        <div>
          gender
          <select value={gender} onChange={e => setGender(e.target.value as Gender)}>
            <option value={Gender.Male}>male</option>
            <option value={Gender.Female}>female</option>
            <option value={Gender.Other}>other</option>
          </select>
        </div>
        <div>occupation <input value={occupation} onChange={e => setOccupation(e.target.value)} /></div>
        <button type="submit">add patient</button>
      </form>
      <table>
        <thead>
          <tr><th>Name</th><th>Gender</th><th>Occupation</th></tr>
        </thead>
        <tbody>
          {patients.map(patient => (
            <tr key={patient.id}>
              <td><Link to={`/patients/${patient.id}`}>{patient.name}</Link></td>
              <td>{patient.gender}</td>
              <td>{patient.occupation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const App = () => (
  <BrowserRouter>
    <div>
      <h1>Patientor</h1>
      <Routes>
        <Route path="/" element={<PatientListPage />} />
        <Route path="/patients/:id" element={<PatientPage />} />
      </Routes>
    </div>
  </BrowserRouter>
);

export default App;
