import { useNavigate } from "react-router-dom";

// Header exibe o título do sistema e fornece ações globais.
// Inclui botões para criar novo cliente e fazer logout da sessão.
export default function Header() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("auth");
    navigate("/login");
  }

  return (
    <div className="header">
      <h2>Sistema de Clientes</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => navigate("/novo")}>
          Novo Cliente
        </button>

        <button
          onClick={logout}
          style={{ background: "#ef4444" }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}