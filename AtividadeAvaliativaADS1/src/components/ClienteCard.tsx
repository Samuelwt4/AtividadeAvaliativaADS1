import type { Cliente } from "../types/cliente";

// ClienteCard apresenta os dados principais de um cliente.
// Cada cliente é exibido em um card separado dentro da lista.
export default function ClienteCard({ cliente }: { cliente: Cliente }) {
  return (
    <div className="cliente">
      <h3>{cliente.nome}</h3>
      <p>{cliente.email}</p>
      <p>{cliente.idade} anos</p>
      <p>{cliente.tipoCliente}</p>
    </div>
  );
}