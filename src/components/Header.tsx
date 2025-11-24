import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const showBackButton = location.pathname !== '/' && location.pathname !== '/add';

  return (
    <header className="app-header">
      <div className="app-header__left">
        <h1 className="app-header__title" onClick={() => navigate('/')}>
          Quản lý Sản phẩm
        </h1>
      </div>
      <nav className="app-header__nav">
        <Link to="/" className="app-header__link">
          Trang chủ
        </Link>
        <Link to="/add" className="app-header__link">
          Thêm sản phẩm
        </Link>
      </nav>
      {showBackButton && (
        <button className="app-header__back" onClick={() => navigate('/')}>
          ← Về trang chủ
        </button>
      )}
    </header>
  );
};

export default Header;

