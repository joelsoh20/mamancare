import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

export const sequelize = new Sequelize({
  dialect: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'postgres',
  username: process.env.DB_USER || 'smi_user',
  password: process.env.DB_PASSWORD || 'Primce2005',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  pool: { max: 5, min: 0, acquire: 30000, idle: 10000 },
  define: { underscored: true, timestamps: true },
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅  PostgreSQL connecté');
  } catch (err) {
    console.error('❌  Connexion PostgreSQL échouée:', err);
    process.exit(1);
  }
};
