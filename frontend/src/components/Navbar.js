import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Navbar({ darkMode, setDarkMode }) {
  const { isAuthenticated, logout, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar bg-gradient-to-r from-primary to-secondary">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-white">
          <i className="fas fa-laugh-beam"></i>
          GrokMemeHub
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-white hover:text-gray-200 transition-colors">
            <i className="fas fa-home mr-2"></i>
            Home
          </Link>
          <Link to="/search" className="text-white hover:text-gray-200 transition-colors">
            <i className="fas fa-search mr-2"></i>
            Search
          </Link>
          {isAuthenticated && (
            <>
              <Link to="/my-memes" className="text-white hover:text-gray-200 transition-colors">
                <i className="fas fa-user mr-2"></i>
                My Memes
              </Link>
              <span className="text-white">{user?.username}</span>
            </>
          )}

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <i className={`fas fa-${darkMode ? 'sun' : 'moon'}`}></i>
          </button>

          {/* Auth Buttons */}
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="btn-outline text-white border-white"
            >
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="btn-outline text-white border-white">
                Login
              </Link>
              <Link to="/register" className="btn-primary bg-white text-primary hover:bg-gray-200">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <i className={`fas fa-${darkMode ? 'sun' : 'moon'}`}></i>
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-2xl"
          >
            <i className={`fas fa-${menuOpen ? 'times' : 'bars'}`}></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu Items */}
      {menuOpen && (
        <div className="md:hidden bg-primary bg-opacity-95 px-4 py-4 space-y-3">
          <Link
            to="/"
            className="block text-white hover:text-gray-200 transition-colors py-2"
            onClick={() => setMenuOpen(false)}
          >
            <i className="fas fa-home mr-2"></i>Home
          </Link>
          <Link
            to="/search"
            className="block text-white hover:text-gray-200 transition-colors py-2"
            onClick={() => setMenuOpen(false)}
          >
            <i className="fas fa-search mr-2"></i>Search
          </Link>
          {isAuthenticated && (
            <>
              <Link
                to="/my-memes"
                className="block text-white hover:text-gray-200 transition-colors py-2"
                onClick={() => setMenuOpen(false)}
              >
                <i className="fas fa-user mr-2"></i>My Memes
              </Link>
              <div className="py-2 text-white">{user?.username}</div>
            </>
          )}
          {isAuthenticated ? (
            <button
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
              className="w-full btn-outline text-white border-white text-left py-2"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="block btn-outline text-white border-white text-center py-2"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block btn-primary bg-white text-primary hover:bg-gray-200 text-center py-2"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
