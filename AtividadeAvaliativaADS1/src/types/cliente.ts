export interface Cliente {
  id?: number;
  nome: string;
  email: string;
  idade: number;
  tipoCliente: string;
  status: string;
  dataNascimento: string;
  interesses: string[];
  observacoes: string;
}