import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { storeActions } from "../store.js";
import { getProfile } from "../Services/ApiServices.js";

export const Profile = () => {
  const navigate = useNavigate();
  const { store, dispatch } = useGlobalReducer();
  const [user, setUser] = useState(null);
  const [hasToken, setHasToken] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setHasToken(false);
        navigate("/login");
        return;
      }

      const data = await getProfile();
      if (!data) {
        setHasToken(false);
        navigate("/login");
        return;
      }

      setUser(data);

      // Cargar favoritos si hay token
      storeActions.fetchFavorites(dispatch);
    };

    fetchProfileData();
  }, []);

  if (!hasToken) {
    return (
      <div className="container mt-5 text-center text-light">
        <p className="text-muted">You must be logged in to see your profile.</p>
      </div>
    );
  }

  return (
    <div className="container mt-5 text-center text-light">
      {user ? (
        <>
          <h2>Welcome, {user.email}</h2>

          <h3 className="mt-4">Your Favorites</h3>
          {store.favorites && store.favorites.length > 0 ? (
            <ul className="list-group mt-3">
              {store.favorites.map((fav) => (
                <li
                  key={`${fav.type}-${fav.uid}`}
                  className="list-group-item bg-dark text-light d-flex justify-content-between align-items-center"
                >
                  {fav.name} ({fav.type})
                  <button
                    className="btn btn-sm btn-outline-warning"
                    onClick={() =>
                      storeActions.removeFavorite(dispatch, fav.type, fav.uid)
                    }
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted mt-3">You have no favorites yet.</p>
          )}
        </>
      ) : (
        <p>Loading profile...</p>
      )}
    </div>
  );
};
