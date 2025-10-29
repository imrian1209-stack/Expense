import express, { Request, Response, Express } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import receiptsRouter from './routes/receipts';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.json({ message: 'API Server is running', version: '1.0.0' });
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Receipt routes
app.use('/api/receipts', receiptsRouter);

app.listen(PORT, () => {
  console.info(`Server is running on http://localhost:${PORT}`);
});

export default app;
