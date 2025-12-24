import { useState } from 'react';
import { queryApi } from '../services/api';
import { QueryResult, ApiError, DatabaseValue } from '../types';
import './QueryPage.css';

const QueryPage = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<QueryResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExecuteQuery = async () => {
    if (!query.trim()) {
      setError('Please enter a query');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await queryApi.executeQuery(query);
      setResult(data);
    } catch (err) {
      const apiError = err as ApiError;
      setError(
        apiError.response?.data?.message ||
          apiError.message ||
          'Query execution failed'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="query-page">
      <h2 className="page-title">SQL Query Editor</h2>

      <div className="query-editor">
        <textarea
          className="query-textarea"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter your SQL query here..."
          rows={10}
        />
        <button
          className="execute-btn"
          onClick={handleExecuteQuery}
          disabled={isLoading}
        >
          {isLoading ? 'Executing...' : 'Execute Query'}
        </button>
      </div>

      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
        </div>
      )}

      {result && (
        <div className="query-result">
          <h3 className="result-title">Result</h3>

          {result.message && (
            <div className="result-message">{result.message}</div>
          )}

          {result.rows && result.rows.length > 0 && (
            <div className="result-table-wrapper">
              <table className="result-table">
                <thead>
                  <tr>
                    {Object.keys(result.rows[0]).map((key) => (
                      <th key={key}>{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((row, index: number) => (
                    <tr key={index}>
                      {Object.values(row).map((value: DatabaseValue, i) => (
                        <td key={i}>{String(value ?? '')}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {result.affectedRows !== undefined && (
            <div className="result-stats">
              <p>Affected Rows: {result.affectedRows}</p>
              {result.insertId && <p>Insert ID: {result.insertId}</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QueryPage;
