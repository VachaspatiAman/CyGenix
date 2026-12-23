export interface PaginatedResponse<T> {
  data: T[];
  pagination: { page: number; pageSize: number; total: number };
}

export interface ApiError {
  code: string;
  message: string;
  fields?: Record<string, string>;
}
