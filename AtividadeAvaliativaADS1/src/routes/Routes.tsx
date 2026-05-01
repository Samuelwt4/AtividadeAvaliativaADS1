import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import NovoCliente from "../pages/NovoCliente";
import PrivateRoute from "../components/PrivateRoute";

// AppRoutes configura os caminhos de navegação da aplicação.
// Usa rotas públicas e privadas para proteger páginas que exigem autenticação.
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        }
      />
      <Route
        path="/novo"
        element={
          <PrivateRoute>
            <NovoCliente />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}