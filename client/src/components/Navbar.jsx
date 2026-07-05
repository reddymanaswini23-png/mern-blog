import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const navigate = useNavigate();
  const { darkMode, setDarkMode } = useTheme();

  const token = localStorage.getItem("token");

  let user = null;

  if (token) {
    try {
      user = JSON.parse(atob(token.split(".")[1]));
    } catch (error) {
      console.log(error);
    }
  }

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"
      } shadow`}
    >
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          📝 MERN Blog
        </Link>

        {/* Mobile Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >

          {/* Left Menu */}
          <ul className="navbar-nav me-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                🏠 Home
              </Link>
            </li>

            {token && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard">
                    📊 Dashboard
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/create">
                    ✍️ Create Blog
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/myblogs">
                    📚 My Blogs
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/bookmarks">
                    🔖 Bookmarks
                  </Link>
                </li>
              </>
            )}

          </ul>

          {/* Right Menu */}
          <ul className="navbar-nav align-items-center">

            {/* Dark Mode */}
            <li className="nav-item me-3">
              <button
                className={`btn ${
                  darkMode
                    ? "btn-outline-light"
                    : "btn-outline-dark"
                }`}
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? "☀ Light" : "🌙 Dark"}
              </button>
            </li>

            {token ? (
              <>
                <li className="nav-item">
                  <span className="navbar-text me-3">
                    👋 Welcome,{" "}
                    <strong>{user?.name}</strong>
                  </span>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-danger"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/login"
                  >
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="nav-link"
                    to="/register"
                  >
                    Register
                  </Link>
                </li>
              </>
            )}

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;