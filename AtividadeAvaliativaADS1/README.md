# Atividade Avaliativa ADS1

Projeto de sistema simples de cadastro de clientes usando React + TypeScript + Vite.

## Arquivos entregues

- `src/` → código-fonte da aplicação React
- `db.json` → banco de dados local usado pelo `json-server`
- `README.md` → instruções de instalação e execução

## Descrição geral

A aplicação possui:

- Tela de login com validação de credenciais estática
- Página principal com listagem de clientes
- Tela de cadastro de novo cliente
- Rotas protegidas por autenticação simples
- Consumo de API REST usando `fetch` e `json-server`

## Requisitos atendidos

- navegação clara entre `/login`, `/` e `/novo`
- labels em todos os campos de formulário
- mensagens de erro visíveis no login e carregamento de clientes
- botões funcionais para login, logout e cadastro
- organização visual mínima e componentes separados
- uso correto de componentes React e hooks (`useState`, `useEffect`)
- configuração de rotas com `react-router-dom`
- controle de formulário em `Login` e `NovoCliente`
- consumo de API em `Home` e `NovoCliente`
- tipagem TypeScript em páginas, componentes e serviços

## Instruções para execução

1. Instale dependências:

```bash
npm install
```

2. Inicie o servidor fake de API com `json-server`:

```bash
npx json-server --watch db.json --port 3001
```

3. Em seguida, inicie o servidor de desenvolvimento do Vite:

```bash
npm run dev
```

4. Abra o navegador em `http://localhost:5173`

5. Se necessário, confirme que o `json-server` está rodando em `http://localhost:3001`.

## Observações técnicas

- A autenticação é feita localmente com `localStorage` usando uma credencial fixa para este protótipo.
- O formulário de cadastro usa `useState` para controlar cada campo e `createCliente` envia os dados para a API.
- A lista de clientes é carregada em `Home` via `useEffect`, garantindo fetch apenas ao montar o componente.
- Rotas privadas são implementadas em `src/components/PrivateRoute.tsx`.
- O backend é simulado com `json-server`, facilitando testes sem servidor real.

## Credenciais de acesso

- E-mail: `admin@teste.com`
- Senha: `123456`


