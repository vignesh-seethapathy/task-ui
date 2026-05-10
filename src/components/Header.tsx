import React from 'react';
import { CheckSquare } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <CheckSquare className="logo-icon" size={32} />
        <h1>TaskFlow</h1>
      </div>
    </header>
  );
};

export default Header;
