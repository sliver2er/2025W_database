import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <h1>MySQL GUI Manager</h1>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">
            Dashboard
          </Link>
          <Link to="/query" className="nav-link">
            Query
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
