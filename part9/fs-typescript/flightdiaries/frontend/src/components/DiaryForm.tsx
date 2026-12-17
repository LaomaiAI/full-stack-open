import { useState } from 'react';
import { NewDiaryEntry, Visibility, Weather } from '../types';

interface Props {
  onAdd: (entry: NewDiaryEntry) => Promise<void>;
}

const DiaryForm = ({ onAdd }: Props) => {
  const [date, setDate] = useState('');
  const [weather, setWeather] = useState<Weather>(Weather.Sunny);
  const [visibility, setVisibility] = useState<Visibility>(Visibility.Good);
  const [comment, setComment] = useState('');

  const handleSubmit = async (event: React.SyntheticEvent) => {
    event.preventDefault();
    await onAdd({ date, weather, visibility, comment });
    setDate('');
    setComment('');
  };

  return (
    <div>
      <h2>Add new entry</h2>
      <form onSubmit={handleSubmit}>
        <div>
          date <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div>
          visibility
          {Object.values(Visibility).map(v => (
            <label key={v}>
              <input type="radio" name="visibility" value={v} checked={visibility === v} onChange={() => setVisibility(v)} /> {v}
            </label>
          ))}
        </div>
        <div>
          weather
          {Object.values(Weather).map(w => (
            <label key={w}>
              <input type="radio" name="weather" value={w} checked={weather === w} onChange={() => setWeather(w)} /> {w}
            </label>
          ))}
        </div>
        <div>
          comment <input value={comment} onChange={e => setComment(e.target.value)} />
        </div>
        <button type="submit">add</button>
      </form>
    </div>
  );
};

export default DiaryForm;
