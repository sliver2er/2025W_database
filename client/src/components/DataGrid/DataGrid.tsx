import { ColumnInfo } from '../../services/api';
import './DataGrid.css';

interface DataGridProps {
  data: any[];
  columns: ColumnInfo[];
  onDelete?: (row: any) => void;
}

const DataGrid = ({ data, columns, onDelete }: DataGridProps) => {
  if (data.length === 0) {
    return <div className="no-data">No data available</div>;
  }

  return (
    <div className="data-grid-wrapper">
      <table className="data-grid">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.Field}>
                <div className="column-header">
                  <span className="column-name">{col.Field}</span>
                  <span className="column-type">{col.Type}</span>
                  {col.Key === 'PRI' && <span className="key-badge">PK</span>}
                </div>
              </th>
            ))}
            {onDelete && <th className="actions-header">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((col) => (
                <td key={col.Field}>
                  {row[col.Field] === null ? (
                    <span className="null-value">NULL</span>
                  ) : (
                    String(row[col.Field])
                  )}
                </td>
              ))}
              {onDelete && (
                <td className="actions-cell">
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(row)}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataGrid;
