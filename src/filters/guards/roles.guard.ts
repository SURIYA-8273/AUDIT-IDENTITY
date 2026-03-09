import {
  CanActivate,
  ExecutionContext,
  Injectable,
  HttpStatus,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AppException } from '../exceptions/app.exception';
import { ErrorCodes } from '../../common/constants/error-codes';
import { FastifyRequest } from 'fastify';

export const ROLES_KEY = 'roles';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context
      .switchToHttp()
      .getRequest<FastifyRequest & { user?: { roles?: string[] } }>();
    const user = request.user;

    if (!user || !requiredRoles.some((role) => user.roles?.includes(role))) {
      throw new AppException(
        'You do not have the required role to access this resource',
        ErrorCodes.FORBIDDEN,
        HttpStatus.FORBIDDEN,
      );
    }

    return true;
  }
}
