import { useEffect, useState, SyntheticEvent } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  Alert, Box, Button, Card, CardContent, MenuItem, Select, TextField, Typography,
} from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import WorkIcon from "@mui/icons-material/Work";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";

import { Diagnosis, Entry, HealthCheckRating, NewEntry, Patient } from "../types";
import patientService from "../services/patients";
import HealthRatingBar from "./HealthRatingBar";

const assertNever = (value: never): never => {
  throw new Error(`Unhandled discriminated union member: ${JSON.stringify(value)}`);
};

const EntryDetails = ({ entry, diagnoses }: { entry: Entry; diagnoses: Diagnosis[] }) => {
  const diagnosisName = (code: string) => diagnoses.find((d) => d.code === code)?.name;
  const codes = entry.diagnosisCodes && entry.diagnosisCodes.length > 0 && (
    <ul>
      {entry.diagnosisCodes.map((code) => (
        <li key={code}>{code} {diagnosisName(code)}</li>
      ))}
    </ul>
  );

  switch (entry.type) {
    case "Hospital":
      return (
        <Card variant="outlined" sx={{ marginBottom: 1 }}>
          <CardContent>
            <Typography>{entry.date} <LocalHospitalIcon /></Typography>
            <Typography><i>{entry.description}</i></Typography>
            {codes}
            <Typography>Discharge: {entry.discharge.date} {entry.discharge.criteria}</Typography>
            <Typography>Diagnose by {entry.specialist}</Typography>
          </CardContent>
        </Card>
      );
    case "OccupationalHealthcare":
      return (
        <Card variant="outlined" sx={{ marginBottom: 1 }}>
          <CardContent>
            <Typography>{entry.date} <WorkIcon /> {entry.employerName}</Typography>
            <Typography><i>{entry.description}</i></Typography>
            {codes}
            {entry.sickLeave && (
              <Typography>Sick leave: {entry.sickLeave.startDate} - {entry.sickLeave.endDate}</Typography>
            )}
            <Typography>Diagnose by {entry.specialist}</Typography>
          </CardContent>
        </Card>
      );
    case "HealthCheck":
      return (
        <Card variant="outlined" sx={{ marginBottom: 1 }}>
          <CardContent>
            <Typography>{entry.date} <MonitorHeartIcon /></Typography>
            <Typography><i>{entry.description}</i></Typography>
            {codes}
            <HealthRatingBar rating={entry.healthCheckRating} showText={false} />
            <Typography>Diagnose by {entry.specialist}</Typography>
          </CardContent>
        </Card>
      );
    default:
      return assertNever(entry);
  }
};

type EntryType = Entry["type"];

const AddEntryForm = ({ patientId, diagnoses, onAdded }: {
  patientId: string;
  diagnoses: Diagnosis[];
  onAdded: (entry: Entry) => void;
}) => {
  const [type, setType] = useState<EntryType>("HealthCheck");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);
  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(HealthCheckRating.Healthy);
  const [dischargeDate, setDischargeDate] = useState("");
  const [dischargeCriteria, setDischargeCriteria] = useState("");
  const [employerName, setEmployerName] = useState("");
  const [sickLeaveStart, setSickLeaveStart] = useState("");
  const [sickLeaveEnd, setSickLeaveEnd] = useState("");
  const [error, setError] = useState<string>();

  const submit = async (event: SyntheticEvent) => {
    event.preventDefault();
    const base = { date, description, specialist, diagnosisCodes };
    let entry: NewEntry;
    switch (type) {
      case "HealthCheck":
        entry = { ...base, type, healthCheckRating };
        break;
      case "Hospital":
        entry = { ...base, type, discharge: { date: dischargeDate, criteria: dischargeCriteria } };
        break;
      case "OccupationalHealthcare":
        entry = {
          ...base, type, employerName,
          ...(sickLeaveStart && sickLeaveEnd
            ? { sickLeave: { startDate: sickLeaveStart, endDate: sickLeaveEnd } }
            : {}),
        };
        break;
    }
    try {
      const added = await patientService.addEntry(patientId, entry);
      onAdded(added);
      setError(undefined);
    } catch (e: unknown) {
      if (axios.isAxiosError(e) && e.response?.data) {
        setError(typeof e.response.data === "string" ? e.response.data : JSON.stringify(e.response.data));
      } else {
        setError("Unknown error");
      }
    }
  };

  return (
    <Box component="form" onSubmit={submit} sx={{ border: "1px dashed grey", padding: 2, marginBottom: 2 }}>
      <Typography variant="h6">New entry</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <Select
        fullWidth value={type} sx={{ marginY: 1 }}
        onChange={(e) => setType(e.target.value as EntryType)}
      >
        <MenuItem value="HealthCheck">HealthCheck</MenuItem>
        <MenuItem value="Hospital">Hospital</MenuItem>
        <MenuItem value="OccupationalHealthcare">OccupationalHealthcare</MenuItem>
      </Select>
      <TextField label="Date" fullWidth value={date} onChange={(e) => setDate(e.target.value)} sx={{ marginY: 1 }} />
      <TextField label="Description" fullWidth value={description} onChange={(e) => setDescription(e.target.value)} sx={{ marginY: 1 }} />
      <TextField label="Specialist" fullWidth value={specialist} onChange={(e) => setSpecialist(e.target.value)} sx={{ marginY: 1 }} />
      <Select
        multiple fullWidth value={diagnosisCodes} sx={{ marginY: 1 }}
        onChange={(e) => setDiagnosisCodes(typeof e.target.value === "string" ? e.target.value.split(",") : e.target.value)}
      >
        {diagnoses.map((d) => (
          <MenuItem key={d.code} value={d.code}>{d.code} {d.name}</MenuItem>
        ))}
      </Select>
      {type === "HealthCheck" && (
        <Select
          fullWidth value={healthCheckRating} sx={{ marginY: 1 }}
          onChange={(e) => setHealthCheckRating(Number(e.target.value) as HealthCheckRating)}
        >
          <MenuItem value={HealthCheckRating.Healthy}>Healthy</MenuItem>
          <MenuItem value={HealthCheckRating.LowRisk}>LowRisk</MenuItem>
          <MenuItem value={HealthCheckRating.HighRisk}>HighRisk</MenuItem>
          <MenuItem value={HealthCheckRating.CriticalRisk}>CriticalRisk</MenuItem>
        </Select>
      )}
      {type === "Hospital" && (
        <>
          <TextField label="Discharge date" fullWidth value={dischargeDate} onChange={(e) => setDischargeDate(e.target.value)} sx={{ marginY: 1 }} />
          <TextField label="Discharge criteria" fullWidth value={dischargeCriteria} onChange={(e) => setDischargeCriteria(e.target.value)} sx={{ marginY: 1 }} />
        </>
      )}
      {type === "OccupationalHealthcare" && (
        <>
          <TextField label="Employer name" fullWidth value={employerName} onChange={(e) => setEmployerName(e.target.value)} sx={{ marginY: 1 }} />
          <TextField label="Sick leave start" fullWidth value={sickLeaveStart} onChange={(e) => setSickLeaveStart(e.target.value)} sx={{ marginY: 1 }} />
          <TextField label="Sick leave end" fullWidth value={sickLeaveEnd} onChange={(e) => setSickLeaveEnd(e.target.value)} sx={{ marginY: 1 }} />
        </>
      )}
      <Button type="submit" variant="contained">Add</Button>
    </Box>
  );
};

const PatientPage = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      const [p, d] = await Promise.all([patientService.getById(id), patientService.getDiagnoses()]);
      setPatient(p);
      setDiagnoses(d);
    };
    void fetchData();
  }, [id]);

  if (!patient) return <Typography>Loading...</Typography>;

  return (
    <div>
      <Typography variant="h4" sx={{ marginBottom: 1 }}>{patient.name}</Typography>
      <Typography>ssn: {patient.ssn}</Typography>
      <Typography>occupation: {patient.occupation}</Typography>
      <Typography variant="h5" sx={{ marginY: 2 }}>entries</Typography>
      {showForm && id && (
        <AddEntryForm
          patientId={id}
          diagnoses={diagnoses}
          onAdded={(entry) => {
            setPatient({ ...patient, entries: patient.entries.concat(entry) });
            setShowForm(false);
          }}
        />
      )}
      {patient.entries.map((entry) => (
        <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
      ))}
      <Button variant="contained" onClick={() => setShowForm(!showForm)}>
        Add New Entry
      </Button>
    </div>
  );
};

export default PatientPage;
