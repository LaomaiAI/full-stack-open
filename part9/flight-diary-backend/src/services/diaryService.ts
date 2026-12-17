import entries from '../data/entries';
import { DiaryEntry, NewDiaryEntry, NonSensitiveDiaryEntry } from '../types';

const getEntries = (): DiaryEntry[] => entries;

const getNonSensitiveEntries = (): NonSensitiveDiaryEntry[] =>
  entries.map(({ id, date, weather, visibility }) => ({ id, date, weather, visibility }));

const findById = (id: number): DiaryEntry | undefined => entries.find(e => e.id === id);

const addEntry = (entry: NewDiaryEntry): DiaryEntry => {
  const newEntry: DiaryEntry = { id: Math.max(...entries.map(e => e.id), 0) + 1, ...entry };
  entries.push(newEntry);
  return newEntry;
};

export default { getEntries, getNonSensitiveEntries, findById, addEntry };
