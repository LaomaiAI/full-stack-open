import { useEffect, useState } from 'react';
import axios from 'axios';
import { DiaryEntry, NewDiaryEntry } from './types';
import { createDiary, getAllDiaries } from './services/diaryService';
import DiaryList from './components/DiaryList';
import DiaryForm from './components/DiaryForm';

const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getAllDiaries().then(setDiaries).catch(() => setError('Failed to fetch diaries'));
  }, []);

  const addDiary = async (entry: NewDiaryEntry) => {
    try {
      const added = await createDiary(entry);
      setDiaries(diaries.concat(added));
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
      <h1>Ilari's flight diaries</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <DiaryForm onAdd={addDiary} />
      <DiaryList diaries={diaries} />
    </div>
  );
};

export default App;
