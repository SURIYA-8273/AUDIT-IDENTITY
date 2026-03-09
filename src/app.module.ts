import { Module } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule } from './config/config.module';
import { LoginModule } from './login/login.module';
import { GlobalExceptionFilter } from './filters/error_handling/global-exception.filter';
import { LoggingInterceptor } from './filters/interceptors/logging.interceptor';
import { ResponseInterceptor } from './filters/interceptors/response.interceptor';

@Module({
  imports: [ConfigModule, LoginModule],
  providers: [
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
    { provide: APP_INTERCEPTOR, useClass: ResponseInterceptor },
  ],
})
export class AppModule {}
