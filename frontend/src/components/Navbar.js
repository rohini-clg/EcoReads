
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo1.png";
import "./Navbar.css";

function Navbar({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
}) {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userId");

    navigate("/login");
  };

  return (
    <div>

      {/* Top Navbar */}
      <nav className="navbar navbar-light bg-light px-4">

        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="EcoReads Logo" height="55" />
        </Link>

        {/* Search */}
        <div className="d-flex w-50">

          <select
            className="form-select w-auto me-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Engineering">Engineering</option>
            <option value="Medical">Medical</option>
            <option value="School">School</option>
            <option value="Novel">Novel</option>
            <option value="Competitive Exam">Competitive Exam</option>
          </select>

          <div className="input-group">

            <input
              type="text"
              className="form-control rounded-pill"
              placeholder="Search books by title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <span className="input-group-text rounded-pill">
              <i className="bi bi-search"></i>
            </span>

          </div>

          <select
            className="form-select w-auto ms-2"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="new">Newest First</option>
          </select>

        </div>

        {/* Right Side */}
        <div>

          {!token ? (
            <>
              <Link
                to="/login"
                className="btn btn-outline-primary rounded-pill me-2"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="btn btn-primary rounded-pill"
              >
                Register
              </Link>
            </>
          ) : (

            <div className="dropdown">

              <button
                className="btn btn-outline-dark dropdown-toggle rounded-pill"
                type="button"
                data-bs-toggle="dropdown"
              >
                {user?.name || "User"}
              </button>

              <ul
                className="dropdown-menu dropdown-menu-end shadow"
                style={{ borderRadius: "12px" }}
              >
             

             <li>
            <Link className="dropdown-item"to="/dashboard">
                  Dasboard
            </Link>
            </li>

              <li>
              <Link className="dropdown-item"to="/profile">
                    Profile
             </Link>
            </li>

                <li>
                  <Link className="dropdown-item" to="/mybooks">
                    📚 My Books
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/wishlist">
                    ❤️ Wishlist
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/sell">
                    ➕ Sell Book
                  </Link>
                </li>

                <li>
                  <hr className="dropdown-divider" />
                </li>

                <li>
                  <button
                    className="dropdown-item text-danger"
                    onClick={handleLogout}
                  >
                    🚪 Logout
                  </button>
                </li>

              </ul>

            </div>

          )}

        </div>

      </nav>

      {/* Bottom Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

        <div className="container">

          <div className="navbar-nav">

            <Link className="nav-link" to="/">
              Home
            </Link>

            {token && (
              <>
                <Link className="nav-link" to="/sell">
                  Sell Book
                </Link>

                <Link className="nav-link" to="/mybooks">
                  My Books
                </Link>

                <Link className="nav-link" to="/wishlist">
                  Wishlist
                </Link>
              </>
            )}

          </div>

        </div>

      </nav>

    </div>
  );
}

export default Navbar;