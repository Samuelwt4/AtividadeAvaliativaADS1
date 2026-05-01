import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCliente } from "../services/api";

// NovoCliente apresenta um formulário para cadastro de novos clientes.
// Usa useState para controlar campos, checkboxes e envia os dados para a API.
export default function NovoCliente() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome: "",
    email: "",
    idade: 0,
    tipoCliente: "",
    status: "",
    dataNascimento: "",
    interesses: [] as string[],
    observacoes: "",
  });

  function handleChange(e: any) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleCheckbox(e: any) {
    const { value, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      interesses: checked
        ? [...prev.interesses, value]
        : prev.interesses.filter((i) => i !== value),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    await createCliente(form);
    navigate("/");
  }

  return (
    <div className="container">
      {}
      <div className="header">
        <h2>Novo Cliente</h2>

        <button
          onClick={() => navigate("/")}
          style={{ background: "#6b7280" }}
        >
          Voltar
        </button>
      </div>

      <form onSubmit={handleSubmit} className="card">
        <label>Nome</label>
        <input name="nome" onChange={handleChange} required/>

        <label>Email</label>
        <input name="email" type="email" onChange={handleChange} required/>

        <label>Idade</label>
        <input name="idade" type="number" onChange={handleChange} required/>
        
        <label>Tipo de Cliente</label>
        <select name="tipoCliente" onChange={handleChange} required>
          <option value="">Selecione</option>
          <option value="Pessoa Física">Pessoa Física</option>
          <option value="Pessoa Jurídica">Pessoa Jurídica</option>
        </select>

        {}
        <label>Status</label>
        <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
          <label>
            <input
              type="radio"
              name="status"
              value="Ativo"
              onChange={handleChange} required/>
            Ativo
          </label>

          <label>
            <input
              type="radio"
              name="status"
              value="Inativo"
              onChange={handleChange}
            />
            Inativo
          </label>
        </div>

        {}
        <label>Interesses</label>
        <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
          <label>
            <input
              type="checkbox"
              value="Receber novidades"
              onChange={handleCheckbox}
            />
            Receber novidades
          </label>

          <label>
            <input
              type="checkbox"
              value="Receber promoções"
              onChange={handleCheckbox}
            />
            Receber promoções
          </label>
        </div>

        <label>Data de nascimento</label>
        <input type="date" name="dataNascimento" onChange={handleChange} required />

        <label>Observações</label>
        <textarea name="observacoes" rows={3} onChange={handleChange} />

        <button
          type="submit"
          style={{ width: "100%", marginTop: "15px" }}
        >
          Salvar cliente
        </button>
      </form>
    </div>
  );
}