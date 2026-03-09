import 'dotenv/config';
import { DataSource } from 'typeorm';
import { ENV } from './env';

export default new DataSource({
  type: ENV.database.type,
  host: ENV.database.host,
  port: ENV.database.port,
  username: ENV.database.username,
  password: ENV.database.password,
  database: ENV.database.name,
  entities: ['src/**/entities/*.entity.ts'],
  migrations: ['src/migrations/*.ts'],
});
