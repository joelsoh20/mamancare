import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import dotenv from 'dotenv';
import { connectDB } from './database/connection';
import { setupAssociations } from './models';
import routes from './routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', routes);

app.get('/health', (_, res) => res.json({ status: 'ok' }));

const start = async () => {
  await connectDB();
  setupAssociations();
  app.listen(PORT, () => {
    console.log(`🚀  API démarrée sur http://localhost:${PORT}`);
  });
};

start();
