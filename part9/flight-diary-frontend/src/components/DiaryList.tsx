import { DiaryEntry } from '../types';

const DiaryList = ({ diaries }: { diaries: DiaryEntry[] }) => (
  <div>
    <h2>Diary entries</h2>
    {diaries.map(diary => (
      <div key={diary.id}>
        <p><b>{diary.date}</b></p>
        <p>visibility: {diary.visibility}</p>
        <p>weather: {diary.weather}</p>
      </div>
    ))}
  </div>
);

export default DiaryList;
