import type { CoursePart } from '../types';

const Total = ({ courseParts }: { courseParts: CoursePart[] }) => (
  <p>
    Number of exercises{' '}
    {courseParts.reduce((sum, part) => sum + part.exerciseCount, 0)}
  </p>
);

export default Total;
