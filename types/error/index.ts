// Common error interface
export interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

// API Error response from server (used by both server and client)
export interface ApiErrorResponse {
  message: string;
  code?: string;
  statusCode?: number;
}
