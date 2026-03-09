export interface ApiResponse<T = any> {
  isSuccessful: boolean;
  errorCode: number;
  message: string;
  resultData?: T;
}
