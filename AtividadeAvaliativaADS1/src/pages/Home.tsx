import { useEffect, useState } from "react";
import { getClientes } from "../services/api";
import ClienteCard from "../components/ClienteCard";
import Header from "../components/Header";
import type { Cliente } from "../types/cliente";

// Home busca e exibe a lista de clientes cadastrados.
// Controle de estado e efeito são usados para consumir a API ao montar o componente.
export default function Home() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getClientes();
        setClientes(data);
      } catch {
        setError("Erro ao carregar");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="container">
      <Header />

      <div className="card">
        <h2>Clientes</h2>

        {loading && <p>Carregando...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && clientes.length === 0 && (
          <p>Nenhum cliente cadastrado</p>
          
        )}

        {clientes.map((c) => (
          <ClienteCard key={c.id} cliente={c} />
        ))}
      </div>
    </div>
  );
}