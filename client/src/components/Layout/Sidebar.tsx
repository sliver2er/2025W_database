import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { tablesApi } from '../../services/api';
import './Sidebar.css';

const Sidebar = () => {
  const {
    data: tables,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['tables'],
    queryFn: tablesApi.getTables,
  });

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h3 className="sidebar-title">Tables</h3>
        {isLoading && <div className="sidebar-loading">Loading...</div>}
        {error && <div className="sidebar-error">Error loading tables</div>}
        {tables && tables.length === 0 && (
          <div className="sidebar-empty">No tables found</div>
        )}
        {tables && tables.length > 0 && (
          <ul className="table-list">
            {tables.map((table) => (
              <li key={table.tableName}>
                <Link to={`/table/${table.tableName}`} className="table-link">
                  <span className="table-name">{table.tableName}</span>
                  <span className="table-count">{table.rowCount}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
