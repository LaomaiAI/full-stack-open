import Header from './components/Header';
import Content from './components/Content';
import Total from './components/Total';
import type { CoursePart } from './types';

const App = () => {
  const courseName = 'Half Stack application development';
  const courseParts: CoursePart[] = [
    {
      kind: 'basic',
      name: 'Fundamentals',
      exerciseCount: 10,
      description: 'This is an awesome course part',
    },
    {
      kind: 'group',
      name: 'Using props to pass data',
      exerciseCount: 7,
      groupProjectCount: 3,
    },
    {
      kind: 'background',
      name: 'Basics of type Narrowing',
      exerciseCount: 7,
      description: 'How to go from unknown to string',
      backgroundMaterial: 'https://docs.typescriptlang.org/handbook/2/narrowing.html',
    },
    {
      kind: 'special',
      name: 'Deeper type usage',
      exerciseCount: 14,
      description: 'Confusing description',
      requirements: ['type', 'narrowing', 'more'],
    },
    {
      kind: 'basic',
      name: 'TypeScript in frontend',
      exerciseCount: 5,
      description: 'a hard part',
    },
  ];

  return (
    <div>
      <Header name={courseName} />
      <Content courseParts={courseParts} />
      <Total courseParts={courseParts} />
    </div>
  );
};

export default App;
