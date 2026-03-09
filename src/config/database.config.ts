import { TypeOrmModule } from '@nestjs/typeorm';
import { ENV } from './env';

export const DatabaseConfig = TypeOrmModule.forRoot({
  type: ENV.database.type,
  host: ENV.database.host,
  port: ENV.database.port,
  username: ENV.database.username,
  password: ENV.database.password,
  database: ENV.database.name,
  autoLoadEntities: ENV.database.autoLoadEntities,
  synchronize: ENV.database.synchronize,
});
