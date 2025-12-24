import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { tablesApi } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const { data: tables, isLoading } = useQuery({
    queryKey: ['tables'],
    queryFn: tablesApi.getTables,
  });

  return (
    <div className="dashboard">
      <h2 className="page-title">Database Overview</h2>

      {isLoading && <div className="loading">Loading tables...</div>}

      {tables && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Tables</h3>
            <p className="stat-number">{tables.length}</p>
          </div>
          <div className="stat-card">
            <h3>Total Rows</h3>
            <p className="stat-number">
              {tables.reduce((sum, table) => sum + table.rowCount, 0)}
            </p>
          </div>
        </div>
      )}

      <div className="tables-section">
        <h3 className="section-title">Tables</h3>
        {tables && tables.length > 0 && (
          <div className="tables-grid">
            {tables.map((table) => (
              <Link
                key={table.tableName}
                to={`/table/${table.tableName}`}
                className="table-card"
              >
                <h4>{table.tableName}</h4>
                <p>{table.rowCount} rows</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
