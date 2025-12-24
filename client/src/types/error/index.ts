import { AxiosError } from 'axios';
import { ApiErrorResponse } from '@shared-types/error';

// Type alias for axios errors with our error response
export type ApiError = AxiosError<ApiErrorResponse>;
