import { ApiResponse } from '../../interfaces/api-response.interface';

export function successResponse<T>(message: string, data?: T): ApiResponse<T> {
  return {
    isSuccessful: true,
    errorCode: 0,
    message,
    resultData: data,
  };
}

export function errorResponse(message: string, errorCode: number): ApiResponse {
  return {
    isSuccessful: false,
    errorCode,
    message,
    resultData: null,
  };
}
