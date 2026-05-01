import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Login define a tela de autenticação do usuário.
// Controla estado dos campos de email e senha e direciona para a home após validação.
export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (email === "admin@teste.com" && senha === "123456") {
      localStorage.setItem("auth", "true");
      navigate("/");
    } else {
      setError("Credenciais inválidas");
    }
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="card">
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Login
        </h2>

        <label>E-mail</label>
        <input
          placeholder="Digite seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Senha</label>
        <input
          type="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button
          type="submit"
          style={{ width: "100%", marginTop: "10px" }}
        >
          Entrar
        </button>
      </form>
    </div>
  );
}