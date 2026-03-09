import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ENV } from './config/env';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = ENV.port;
  const host = ENV.host;
  await app.listen(port, host);
  Logger.log(
    `🚀 Server running on http://${host}:${port} in ${ENV.nodeEnv} mode`,
    'Bootstrap',
  );
}

bootstrap().catch((err) => {
  Logger.error('Error starting server', err);
  process.exit(1);
});
