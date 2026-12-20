// API response interface
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Pagination interface
export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalUsers?: number;
  totalFundings?: number;
  totalRequests?: number;
  limit: number;
}
