import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

// 👇 Importa la funzione che carica il token salvato
import { loadAuthFromStorage } from './api/axiosClient';

// 👇 Carica il token da localStorage (se presente)
loadAuthFromStorage();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
