import { Diagnosis, Entry } from '../types';

const assertNever = (value: never): never => {
  throw new Error(`Unhandled discriminated union member: ${JSON.stringify(value)}`);
};

interface Props {
  entry: Entry;
  diagnoses: Diagnosis[];
}

const EntryDetails = ({ entry, diagnoses }: Props) => {
  const diagnosisName = (code: string) => diagnoses.find(d => d.code === code)?.name ?? '';

  const base = (
    <div>
      <p>{entry.date} <i>{entry.description}</i></p>
      {entry.diagnosisCodes && (
        <ul>
          {entry.diagnosisCodes.map(code => (
            <li key={code}>{code} {diagnosisName(code)}</li>
          ))}
        </ul>
      )}
      <p>diagnose by {entry.specialist}</p>
    </div>
  );

  switch (entry.type) {
    case 'Hospital':
      return (
        <div style={{ border: '1px solid black', padding: 8, marginBottom: 8 }}>
          {base}
          <p>discharge: {entry.discharge.date} {entry.discharge.criteria}</p>
        </div>
      );
    case 'OccupationalHealthcare':
      return (
        <div style={{ border: '1px solid black', padding: 8, marginBottom: 8 }}>
          {base}
          <p>employer: {entry.employerName}</p>
          {entry.sickLeave && <p>sick leave: {entry.sickLeave.startDate} - {entry.sickLeave.endDate}</p>}
        </div>
      );
    case 'HealthCheck':
      return (
        <div style={{ border: '1px solid black', padding: 8, marginBottom: 8 }}>
          {base}
          <p>health check rating: {entry.healthCheckRating}</p>
        </div>
      );
    default:
      return assertNever(entry);
  }
};

export default EntryDetails;
