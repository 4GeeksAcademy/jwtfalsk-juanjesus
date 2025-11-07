import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { logout, isAuthenticated } from "../Services/ApiServices";

export const Navbar = () => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();
  const maxFavorites = 15;
  const loggedIn = isAuthenticated();

  const displayedFavorites = store.favorites?.slice(0, maxFavorites) || [];

  const removeFavorite = (type, uid, e) => {
    e.stopPropagation();
    dispatch({ type: "REMOVE_FAVORITE", payload: { type, uid } });
  };

  const handleLogout = () => {
    logout();
    dispatch({ type: "CLEAR_FAVORITES" });
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container d-flex justify-content-between align-items-center">
        {/* Logo */}
        <Link to={loggedIn ? "/home" : "/"}>
          <span className="navbar-brand mb-0 h1">
            <i
              className="fa-solid fa-jedi fa-2x"
              style={{ color: "#f5c000" }}
            ></i>
          </span>
        </Link>

        {/* Si no está logueado → botones de login/signup */}
        {!loggedIn && (
          <div>
            <Link to="/" className="btn btn-outline-warning me-2">
              Login
            </Link>
            <Link to="/signup" className="btn btn-warning">
              Signup
            </Link>
          </div>
        )}

        {/* Si está logueado → dropdown de favoritos y logout */}
        {loggedIn && (
          <div className="d-flex align-items-center">
            {/* Dropdown de favoritos */}
            <div className="dropdown me-3">
              <button
                className="btn btn-warning dropdown-toggle"
                type="button"
                id="favoritesDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Favorites ({store.favorites?.length || 0})
              </button>
              <ul
                className="dropdown-menu dropdown-menu-end"
                aria-labelledby="favoritesDropdown"
              >
                {displayedFavorites.length > 0 ? (
                  displayedFavorites.map((fav) => (
                    <li
                      key={`${fav.type}-${fav.uid}`}
                      className="d-flex align-items-center justify-content-between px-2"
                    >
                      <button
                        className="dropdown-item text-start w-100"
                        onClick={() =>
                          navigate(`/single/${fav.type}/${fav.uid}`)
                        }
                      >
                        {fav.name}
                      </button>
                      <button
                        className="btn btn-outline-secondary btn-sm ms-2"
                        onClick={(e) => removeFavorite(fav.type, fav.uid, e)}
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </li>
                  ))
                ) : (
                  <li>
                    <span className="dropdown-item text-muted">
                      No favorites yet
                    </span>
                  </li>
                )}
              </ul>
            </div>

            {/* Logout */}
            <button className="btn btn-outline-light" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
