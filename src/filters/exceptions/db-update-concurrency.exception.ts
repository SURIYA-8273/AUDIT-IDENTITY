import { HttpException, HttpStatus } from '@nestjs/common';
import { ErrorCodes } from '../../common/constants/error-codes';

/**
 * Thrown when a database update encounters a concurrency conflict
 * (e.g., optimistic locking / version mismatch).
 */
export class DbUpdateConcurrencyException extends HttpException {
  public readonly errorCode = ErrorCodes.DB_UPDATE_CONCURRENCY;

  constructor(entity: string) {
    super(
      `Concurrency conflict: the ${entity} record was modified by another process`,
      HttpStatus.CONFLICT,
    );
  }
}
