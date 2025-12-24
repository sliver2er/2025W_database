import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface TableInfo {
  tableName: string;
  rowCount: number;
}

export interface ColumnInfo {
  Field: string;
  Type: string;
  Null: string;
  Key: string;
  Default: string | null;
  Extra: string;
}

export interface TableDataResponse {
  data: any[];
  total: number;
  page: number;
  totalPages: number;
}

// 테이블 관련 API
export const tablesApi = {
  // 모든 테이블 목록 조회
  getTables: async (): Promise<TableInfo[]> => {
    const response = await apiClient.get<{ success: boolean; data: TableInfo[] }>('/tables');
    return response.data.data;
  },

  // 테이블 컬럼 정보 조회
  getTableColumns: async (tableName: string): Promise<ColumnInfo[]> => {
    const response = await apiClient.get<{ success: boolean; data: ColumnInfo[] }>(
      `/tables/${tableName}/columns`
    );
    return response.data.data;
  },

  // 테이블 데이터 조회 (페이지네이션)
  getTableData: async (tableName: string, page: number = 1, limit: number = 50): Promise<TableDataResponse> => {
    const response = await apiClient.get<{ success: boolean; data: TableDataResponse }>(
      `/tables/${tableName}/data`,
      { params: { page, limit } }
    );
    return response.data.data;
  },
};

// 데이터 관련 API
export const dataApi = {
  // 데이터 추가
  createData: async (tableName: string, data: Record<string, any>) => {
    const response = await apiClient.post(`/data/${tableName}`, data);
    return response.data;
  },

  // 데이터 수정
  updateData: async (tableName: string, data: Record<string, any>, where: Record<string, any>) => {
    const response = await apiClient.put(`/data/${tableName}`, { data, where });
    return response.data;
  },

  // 데이터 삭제
  deleteData: async (tableName: string, where: Record<string, any>) => {
    const response = await apiClient.delete(`/data/${tableName}`, { data: where });
    return response.data;
  },

  // 단일 행 조회
  getRowById: async (tableName: string, where: Record<string, any>) => {
    const response = await apiClient.get(`/data/${tableName}/row`, { params: where });
    return response.data;
  },
};

// 쿼리 관련 API
export const queryApi = {
  // SQL 쿼리 실행
  executeQuery: async (query: string) => {
    const response = await apiClient.post('/query', { query });
    return response.data;
  },
};

export default apiClient;
