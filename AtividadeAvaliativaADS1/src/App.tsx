import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/Routes";

// App root component.
// Envolve a aplicação com BrowserRouter para habilitar a navegação de rotas.
// Serve como ponto de entrada para renderizar a configuração de rotas.
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}