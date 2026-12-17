import express from 'express';
import { calculateBmi } from './bmiCalculator';
import { calculateExercises } from './exerciseCalculator';

const app = express();
app.use(express.json());

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
  const height = Number(req.query.height);
  const weight = Number(req.query.weight);
  if (!req.query.height || !req.query.weight || isNaN(height) || isNaN(weight)) {
    res.status(400).json({ error: 'malformatted parameters' });
    return;
  }
  res.json({ weight, height, bmi: calculateBmi(height, weight) });
});

app.post('/exercises', (req, res) => {
  const body = req.body as { daily_exercises?: unknown; target?: unknown };
  if (body.daily_exercises === undefined || body.target === undefined) {
    res.status(400).json({ error: 'parameters missing' });
    return;
  }
  const hours = body.daily_exercises;
  const target = Number(body.target);
  if (!Array.isArray(hours) || hours.some(h => typeof h !== 'number' || isNaN(h)) || isNaN(target)) {
    res.status(400).json({ error: 'malformatted parameters' });
    return;
  }
  res.json(calculateExercises(hours as number[], target));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
