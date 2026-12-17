import express from 'express';
import cors from 'cors';
import diariesRouter from './routes/diaries';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.get('/ping', (_req, res) => {
  res.send('pong');
});

app.use('/api/diaries', diariesRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
