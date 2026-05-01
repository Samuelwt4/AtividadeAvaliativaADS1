import { Navigate } from "react-router-dom";

// PrivateRoute controla o acesso a páginas só após login.
// Se o usuário não estiver autenticado, redireciona para /login.
export default function PrivateRoute({ children }: any) {
  const isAuth = localStorage.getItem("auth");

  return isAuth ? children : <Navigate to="/login" />;
}