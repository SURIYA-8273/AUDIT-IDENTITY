import * as dotenv from 'dotenv';
import * as path from 'path';

const nodeEnv = process.env.NODE_ENV || 'development';
dotenv.config({ path: path.resolve(process.cwd(), `.env.${nodeEnv}`) });

function required(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`❌ Environment variable ${name} is missing`);
  }
  return value;
}

export const ENV = {
  nodeEnv,
  port: Number(required(process.env.PORT, 'PORT')),
  host: required(process.env.HOST, 'HOST'),
  database: {
    type: required(process.env.DB_TYPE, 'DB_TYPE') as 'postgres',
    host: required(process.env.DB_HOST, 'DB_HOST'),
    port: Number(required(process.env.DB_PORT, 'DB_PORT')),
    username: required(process.env.DB_USERNAME, 'DB_USERNAME'),
    password: required(process.env.DB_PASSWORD, 'DB_PASSWORD'),
    name: required(process.env.DB_NAME, 'DB_NAME'),
    autoLoadEntities:
      required(process.env.DB_AUTO_LOAD_ENTITIES, 'DB_AUTO_LOAD_ENTITIES') ===
      'true',
    synchronize:
      required(process.env.DB_SYNCHRONIZE, 'DB_SYNCHRONIZE') === 'true',
  },
};
