import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tablesApi, dataApi } from '../services/api';
import DataGrid from '../components/DataGrid/DataGrid';
import { DatabaseRecord, DatabaseValue } from '../types';
import './TableView.css';

const TableView = () => {
  const { tableName } = useParams<{ tableName: string }>();
  const [page, setPage] = useState(1);
  const [limit] = useState(50);
  const queryClient = useQueryClient();

  const { data: columns } = useQuery({
    queryKey: ['columns', tableName],
    queryFn: () => tablesApi.getTableColumns(tableName!),
    enabled: !!tableName,
  });

  const { data: tableData, isLoading } = useQuery({
    queryKey: ['tableData', tableName, page, limit],
    queryFn: () => tablesApi.getTableData(tableName!, page, limit),
    enabled: !!tableName,
  });

  const deleteMutation = useMutation({
    mutationFn: ({
      tableName,
      where,
    }: {
      tableName: string;
      where: Record<string, DatabaseValue>;
    }) => dataApi.deleteData(tableName, where),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tableData', tableName] });
      queryClient.invalidateQueries({ queryKey: ['tables'] });
    },
  });

  const handleDelete = async (row: DatabaseRecord) => {
    if (!tableName || !columns) return;

    const primaryKey = columns.find((col) => col.Key === 'PRI');
    if (!primaryKey) {
      alert('Cannot delete: No primary key found');
      return;
    }

    if (window.confirm('Are you sure you want to delete this row?')) {
      await deleteMutation.mutateAsync({
        tableName,
        where: { [primaryKey.Field]: row[primaryKey.Field] },
      });
    }
  };

  return (
    <div className="table-view">
      <div className="table-header">
        <h2 className="page-title">{tableName}</h2>
        <div className="table-info">
          {tableData && (
            <span>
              Showing {tableData.data.length} of {tableData.total} rows
            </span>
          )}
        </div>
      </div>

      {isLoading && <div className="loading">Loading data...</div>}

      {tableData && columns && (
        <>
          <DataGrid
            data={tableData.data}
            columns={columns}
            onDelete={handleDelete}
          />

          {tableData.totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="pagination-btn"
              >
                Previous
              </button>
              <span className="pagination-info">
                Page {page} of {tableData.totalPages}
              </span>
              <button
                onClick={() =>
                  setPage((p) => Math.min(tableData.totalPages, p + 1))
                }
                disabled={page === tableData.totalPages}
                className="pagination-btn"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TableView;
