import type { Patient} from '../types';
import { Gender, HealthCheckRating } from '../types';

const patients: Patient[] = [
  {
    id: 'd2773336-f723-11e9-8f0b-362b9e155667',
    name: 'John McClane',
    dateOfBirth: '1986-07-09',
    ssn: '090786-122X',
    gender: Gender.Male,
    occupation: 'New york city cop',
    entries: [
      {
        id: 'fcd59fa5-4f4d-4d24-8fa3-6d80f6027239',
        date: '2015-01-02',
        type: 'Hospital',
        specialist: 'MD House',
        diagnosisCodes: ['S62.5'],
        description: 'Healing time appr. 2 weeks. patient does not remember how he got the injury.',
        discharge: { date: '2015-01-16', criteria: 'Thumb has healed.' }
      }
    ]
  },
  {
    id: '9405a1b8-f723-11e9-8f0b-362b9e155667',
    name: 'Martin Riggs',
    dateOfBirth: '1979-01-30',
    ssn: '300179-77A',
    gender: Gender.Male,
    occupation: 'Cop',
    entries: [
      {
        id: 'd82d2904-3836-11ec-8c7d-0242ac130004',
        date: '2019-08-05',
        type: 'OccupationalHealthcare',
        specialist: 'MD House',
        employerName: 'HyPD',
        diagnosisCodes: ['Z57.1'],
        description: 'Patient mistakenly found himself in a nuclear plant waste site without protection gear. Very minor radiation poisoning. ',
        sickLeave: { startDate: '2019-08-05', endDate: '2019-08-28' }
      }
    ]
  },
  {
    id: '4e4a3f76-f723-11e9-8f0b-362b9e155667',
    name: 'Hans Gruber',
    dateOfBirth: '1970-04-25',
    ssn: '250470-555L',
    gender: Gender.Other,
    occupation: 'Technician',
    entries: [
      {
        id: 'd82d2904-3836-11ec-8c7d-0242ac130005',
        date: '2019-05-01',
        type: 'HealthCheck',
        specialist: 'MD House',
        healthCheckRating: HealthCheckRating.Healthy,
        description: 'Yearly control visit. Cholesterol levels back to normal.'
      }
    ]
  },
  {
    id: '54a68336-f723-11e9-8f0b-362b9e155667',
    name: 'Dana Scully',
    dateOfBirth: '1974-01-05',
    ssn: '050174-432N',
    gender: Gender.Female,
    occupation: 'Forensic Pathologist',
    entries: [
      {
        id: 'd82d2904-3836-11ec-8c7d-0242ac130006',
        date: '2019-10-20',
        type: 'Hospital',
        specialist: 'MD House',
        description: 'contusion to left cheek, head trauma.',
        diagnosisCodes: ['S03.5'],
        discharge: { date: '2019-10-20', criteria: 'Head injury requires continuous monitoring. Discharge in two weeks.' }
      },
      {
        id: 'd82d2904-3836-11ec-8c7d-0242ac130007',
        date: '2019-11-01',
        type: 'OccupationalHealthcare',
        specialist: 'MD House',
        employerName: 'FBI',
        description: 'Prescriptions renewed.',
        diagnosisCodes: ['Z74.3']
      },
      {
        id: 'd82d2904-3836-11ec-8c7d-0242ac130008',
        date: '2019-11-05',
        type: 'HealthCheck',
        specialist: 'MD House',
        description: 'Control visit, head injury still present.',
        healthCheckRating: HealthCheckRating.HighRisk
      }
    ]
  },
  {
    id: 'c5d67558-f723-11e9-8f0b-362b9e155667',
    name: 'Matti Luukkainen',
    dateOfBirth: '1971-04-09',
    ssn: '090471-8890',
    gender: Gender.Male,
    occupation: 'Digital evangelist',
    entries: [
      {
        id: 'd82d2904-3836-11ec-8c7d-0242ac130009',
        date: '2019-05-05',
        type: 'HealthCheck',
        specialist: 'MD House',
        description: 'My lower left leg has been hurting for the last few weeks. No reason for it to be injured, I have been doing lots of walking though.',
        healthCheckRating: HealthCheckRating.LowRisk
      },
      {
        id: 'd82d2904-3836-11ec-8c7d-0242ac130010',
        date: '2019-05-11',
        type: 'OccupationalHealthcare',
        specialist: 'MD House',
        employerName: 'Terveystalo',
        description: 'Patient reported severe back pain. MRI shows a herniated disc.',
        diagnosisCodes: ['M51.2']
      },
      {
        id: 'd82d2904-3836-11ec-8c7d-0242ac130011',
        date: '2019-05-22',
        type: 'HealthCheck',
        specialist: 'MD House',
        description: 'Control visit. Leg has healed.',
        healthCheckRating: HealthCheckRating.Healthy
      }
    ]
  }
];

export default patients;
