import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { FastifyReply } from 'fastify';

import { AppException } from '../exceptions/app.exception';
import { ErrorCodes } from '../../common/constants/error-codes';
import { errorResponse } from '../../common/helpers/response.helper';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const reply = ctx.getResponse<FastifyReply>();

    const { status, errorCode, message } = this.resolveError(exception);

    const isDev = process.env.NODE_ENV === 'development';

    if (isDev) {
      this.logger.error(
        `[${errorCode}] ${message}`,
        exception instanceof Error ? exception.stack : '',
      );
    } else {
      this.logger.error(`[${errorCode}] ${message}`);
    }

    const response = errorResponse(message, errorCode);

    reply.status(status).send(response);
  }

  private resolveError(exception: unknown) {
    if (exception instanceof AppException) {
      return {
        status: exception.getStatus(),
        errorCode: exception.errorCode,
        message: exception.message,
      };
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse();

      return {
        status,
        errorCode: ErrorCodes.INTERNAL_ERROR,
        message: this.extractMessage(response),
      };
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      errorCode: ErrorCodes.UNKNOWN_ERROR,
      message: 'Internal server error',
    };
  }

  private extractMessage(response: unknown): string {
    if (typeof response === 'string') {
      return response;
    }

    if (
      typeof response === 'object' &&
      response !== null &&
      'message' in response
    ) {
      return String((response as Record<string, unknown>).message);
    }

    return 'Internal server error';
  }
}
