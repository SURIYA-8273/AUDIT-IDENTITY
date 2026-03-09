import {
  CanActivate,
  ExecutionContext,
  Injectable,
  HttpStatus,
} from '@nestjs/common';
import { AppException } from '../exceptions/app.exception';
import { ErrorCodes } from '../../common/constants/error-codes';
import { FastifyRequest } from 'fastify';

/**
 * Placeholder authentication guard.
 * Replace the validation logic with your actual auth strategy
 * (JWT verification, session lookup, etc.).
 */
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<FastifyRequest>();
    const authHeader = request.headers['authorization'];

    if (!authHeader) {
      throw new AppException(
        'Missing authorization header',
        ErrorCodes.UNAUTHORIZED,
        HttpStatus.UNAUTHORIZED,
      );
    }

    return true;
  }
}
