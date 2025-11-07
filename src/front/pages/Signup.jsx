// src/front/pages/Signup.jsx
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup, isAuthenticated } from "../Services/ApiServices";

export const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  // Si ya está autenticado → redirigir
  useEffect(() => {
    if (isAuthenticated()) navigate("/home");
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await signup(formData);
    if (success) navigate("/"); // volver al login
  };

  return (
    <div className="container d-flex flex-column align-items-center justify-content-center" style={{ height: "90vh" }}>
      <div className="card bg-dark text-light p-4 shadow-lg" style={{ maxWidth: "400px", width: "100%" }}>
        <h2 className="text-center mb-4" style={{ color: "#f5c000" }}>
          Join the Jedi Order
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="you@galaxy.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button className="btn btn-warning w-100 mt-3" type="submit">
            Create Account
          </button>
        </form>
        <p className="text-center mt-3">
          Already have an account?{" "}
          <Link to="/" className="text-warning">
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
};
