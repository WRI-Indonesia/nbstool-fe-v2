export interface ApiResponseDto<T> {
  status: "success" | "error";
  message: string | string[];
  result: T;
}
