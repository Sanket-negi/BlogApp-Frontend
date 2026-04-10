import { Link, useLocation, useNavigate } from 'react-router-dom';
import { clearToken, getToken, getUsernameFromToken } from '../auth';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const token = getToken();
  const username = token ? getUsernameFromToken() : null;

  const handleLogout = () => {
    clearToken();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Link to="/">Blog App</Link>
      </div>
      <nav className="navbar-menu">
        {token ? (
          <>
            <Link to="/">Home</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/my-posts">My Posts</Link>
            <Link to="/create">Create Post</Link>
            <button type="button" className="button-link" onClick={handleLogout}>
              Logout
            </button>
            <span className="navbar-user">{username}</span>
          </>
        ) : (
          <> 
            <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>
              Login
            </Link>
            <Link to="/register" className={location.pathname === '/register' ? 'active' : ''}>
              Register
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
