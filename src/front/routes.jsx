// src/front/js/routes.jsx
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { Single } from "./pages/Single";
import { Demo } from "./pages/Demo";
import { Signup } from "./pages/Signup";
import { Login } from "./pages/Login";
import { Profile } from "./pages/Profile";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>}>
      {/* Login como landing */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Páginas internas */}
      <Route path="/home" element={<Home />} />
      <Route path="/single/:category/:uid" element={<Single />} />
      <Route path="/demo" element={<Demo />} />
      <Route path="/profile" element={<Profile />} />
    </Route>
  )
);
