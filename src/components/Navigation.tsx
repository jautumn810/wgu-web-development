import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
  const location = useLocation();

  return (
    <nav>
      <ul>
        <li>
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'active' : ''}
          >
            Home
          </Link>
        </li>
        <li>
          <Link 
            to="/sacramento" 
            className={location.pathname === '/sacramento' ? 'active' : ''}
          >
            Sacramento
          </Link>
        </li>
        <li>
          <Link 
            to="/losangeles" 
            className={location.pathname === '/losangeles' ? 'active' : ''}
          >
            Los Angeles
          </Link>
        </li>
        <li>
          <Link 
            to="/sandiego" 
            className={location.pathname === '/sandiego' ? 'active' : ''}
          >
            San Diego
          </Link>
        </li>
        <li>
          <Link 
            to="/contact" 
            className={location.pathname === '/contact' ? 'active' : ''}
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
