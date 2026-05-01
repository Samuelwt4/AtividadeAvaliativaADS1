const API = "http://localhost:3001/clientes";

export async function getClientes() {
  const res = await fetch(API);
  return res.json();
}

export async function createCliente(data: any) {
  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function getClienteById(id: string) {
  const res = await fetch(`${API}/${id}`);
  return res.json();
}

export async function updateCliente(id: string, data: any) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function deleteCliente(id: number) {
  await fetch(`${API}/${id}`, {
    method: "DELETE",
  });
}