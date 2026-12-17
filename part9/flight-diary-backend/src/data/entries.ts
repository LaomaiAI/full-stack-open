import { DiaryEntry, Visibility, Weather } from '../types';

const entries: DiaryEntry[] = [
  { id: 1, date: '2017-01-01', weather: Weather.Rainy, visibility: Visibility.Poor, comment: 'Pretty scary flight, I am glad I am alive' },
  { id: 2, date: '2017-04-01', weather: Weather.Sunny, visibility: Visibility.Good, comment: 'Everything went better than expected, I am learning quite a bit' },
  { id: 3, date: '2017-04-15', weather: Weather.Windy, visibility: Visibility.Good, comment: 'I am getting pretty confident although I hit a flock of birds' },
  { id: 4, date: '2017-05-11', weather: Weather.Cloudy, visibility: Visibility.Ok, comment: 'I almost failed the landing but I survived' }
];

export default entries;
