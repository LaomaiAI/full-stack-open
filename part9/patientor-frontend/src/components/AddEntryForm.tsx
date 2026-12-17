import { useState } from 'react';
import { Diagnosis, HealthCheckRating, NewEntry } from '../types';

interface Props {
  diagnoses: Diagnosis[];
  onAdd: (entry: NewEntry) => Promise<void>;
}

type EntryType = 'HealthCheck' | 'Hospital' | 'OccupationalHealthcare';

const AddEntryForm = ({ diagnoses, onAdd }: Props) => {
  const [type, setType] = useState<EntryType>('HealthCheck');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [specialist, setSpecialist] = useState('');
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(HealthCheckRating.Healthy);
  const [dischargeDate, setDischargeDate] = useState('');
  const [dischargeCriteria, setDischargeCriteria] = useState('');
  const [employerName, setEmployerName] = useState('');
  const [sickLeaveStart, setSickLeaveStart] = useState('');
  const [sickLeaveEnd, setSickLeaveEnd] = useState('');

  const handleSubmit = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    const base = { description, date, specialist, diagnosisCodes };
    let entry: NewEntry;
    if (type === 'HealthCheck') {
      entry = { ...base, type, healthCheckRating };
    } else if (type === 'Hospital') {
      entry = { ...base, type, discharge: { date: dischargeDate, criteria: dischargeCriteria } };
    } else {
      entry = {
        ...base,
        type,
        employerName,
        ...(sickLeaveStart && sickLeaveEnd
          ? { sickLeave: { startDate: sickLeaveStart, endDate: sickLeaveEnd } }
          : {})
      };
    }
    await onAdd(entry);
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px dashed gray', padding: 8, marginBottom: 16 }}>
      <h3>New entry</h3>
      <div>
        type
        <select value={type} onChange={e => setType(e.target.value as EntryType)}>
          <option value="HealthCheck">HealthCheck</option>
          <option value="Hospital">Hospital</option>
          <option value="OccupationalHealthcare">OccupationalHealthcare</option>
        </select>
      </div>
      <div>description <input value={description} onChange={e => setDescription(e.target.value)} /></div>
      <div>date <input type="date" value={date} onChange={e => setDate(e.target.value)} /></div>
      <div>specialist <input value={specialist} onChange={e => setSpecialist(e.target.value)} /></div>
      <div>
        diagnosis codes
        <select
          multiple
          value={diagnosisCodes}
          onChange={e => setDiagnosisCodes(Array.from(e.target.selectedOptions).map(o => o.value))}
        >
          {diagnoses.map(d => (
            <option key={d.code} value={d.code}>{d.code} - {d.name}</option>
          ))}
        </select>
      </div>
      {type === 'HealthCheck' && (
        <div>
          health check rating
          <select value={healthCheckRating} onChange={e => setHealthCheckRating(Number(e.target.value) as HealthCheckRating)}>
            <option value={0}>Healthy</option>
            <option value={1}>LowRisk</option>
            <option value={2}>HighRisk</option>
            <option value={3}>CriticalRisk</option>
          </select>
        </div>
      )}
      {type === 'Hospital' && (
        <>
          <div>discharge date <input type="date" value={dischargeDate} onChange={e => setDischargeDate(e.target.value)} /></div>
          <div>discharge criteria <input value={dischargeCriteria} onChange={e => setDischargeCriteria(e.target.value)} /></div>
        </>
      )}
      {type === 'OccupationalHealthcare' && (
        <>
          <div>employer name <input value={employerName} onChange={e => setEmployerName(e.target.value)} /></div>
          <div>sick leave start <input type="date" value={sickLeaveStart} onChange={e => setSickLeaveStart(e.target.value)} /></div>
          <div>sick leave end <input type="date" value={sickLeaveEnd} onChange={e => setSickLeaveEnd(e.target.value)} /></div>
        </>
      )}
      <button type="submit">add entry</button>
    </form>
  );
};

export default AddEntryForm;
