
import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import "./App.css";
import Admin from "./pages/Admin";
import Marks from "./pages/Marks";
import Home from "./pages/Home";
import CallApi from "./CallApi.jsx";
import Login from "./Login.jsx";

import Layout from "./components/Layout";
import Tasks from "./pages/Tasks";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/Home" replace />} />

      <Route path="/Home" element={<Home />} />

      <Route
        path="/admin"
        element={
          isAuthenticated ? (
            <Admin />
          ) : (
            <Navigate to="/Login" replace />
          )
        }
      />

      <Route path="/Marks" element={<Marks />} />

      <Route path="/CallApi" element={<CallApi />} />

      <Route
        path="/Login"
        element={
          <Login onLogin={() => setIsAuthenticated(true)} />
        }
      />

      <Route path="/workspace" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tasks" element={<Tasks />} />
      </Route>

    </Routes>
  );
}

export default App;
