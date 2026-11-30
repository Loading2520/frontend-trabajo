
import { useContext } from "react";
import { Routes, Route, Navigate } from "react-router";
import { AuthContext } from "./context/AuthContext";

import Layout from "./components/Layout";
import Login from "./components/Login";
import ListaCoches from "./components/ListaCoches";
import CrearCoche from "./components/CrearCoche";
import EditarCoche from "./components/EditarCoche";
import ListaUsuarios from "./components/ListaUsuarios";
import CrearUsuario from "./components/CrearUsuario";
import EditarUsuario from "./components/EditarUsuario";

import "./App.css";

function App() {
  const auth = useContext(AuthContext);

  if (!auth) return null;

  if (auth.comprobando) {
    return <p>Comprobando sesión...</p>;
  }

  return (
    <Routes>
      {/* Inicio */}
      <Route
        path="/"
        element={
          <Navigate to={auth.usuario ? "/coches" : "/login"} replace />
        }
      />

      {/* Login */}
      <Route
        path="/login"
        element={
          auth.usuario
            ? <Navigate to="/coches" replace />
            : <Login />
        }
      />

      {/* Páginas privadas */}
      <Route
        element={
          auth.usuario
            ? <Layout />
            : <Navigate to="/login" replace />
        }
      >
        <Route path="/coches" element={<ListaCoches />} />

        <Route
          path="/coches/nuevo"
          element={
            auth.usuario?.rol === "admin"
              ? <CrearCoche />
              : <Navigate to="/coches" replace />
          }
        />

        <Route
          path="/coches/:id/editar"
          element={
            auth.usuario?.rol === "admin"
              ? <EditarCoche />
              : <Navigate to="/coches" replace />
          }
        />

        <Route
          path="/usuarios"
          element={
            auth.usuario?.rol === "admin"
              ? <ListaUsuarios />
              : <Navigate to="/coches" replace />
          }
        />

        <Route
          path="/usuarios/nuevo"
          element={
            auth.usuario?.rol === "admin"
              ? <CrearUsuario />
              : <Navigate to="/coches" replace />
          }
        />

        <Route
          path="/usuarios/:id/editar"
          element={
            auth.usuario?.rol === "admin"
              ? <EditarUsuario />
              : <Navigate to="/coches" replace />
          }
        />
      </Route>

      {/* Otras rutas */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
