import { HttpException, HttpStatus } from '@nestjs/common';
import { ErrorCode } from '../../common/constants/error-codes';

export class AppException extends HttpException {
  public readonly errorCode: ErrorCode;

  constructor(
    message: string,
    errorCode: ErrorCode,
    httpStatus: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR,
  ) {
    super(message, httpStatus);
    this.errorCode = errorCode;
  }
}
