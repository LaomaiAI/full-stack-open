import diagnoses from '../data/diagnoses';
import type { Diagnosis } from '../types';

const getEntries = (): Diagnosis[] => diagnoses;

export default { getEntries };
