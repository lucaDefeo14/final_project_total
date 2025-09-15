import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'http://localhost:8081/api',
});

// Variabile locale per mantenere il token in memoria (evita di salvarlo in chiaro nel localStorage)
let authToken = null;

// Setta il token di Basic Auth (token deve essere "Basic base64(username:password)")
export function setAuth(username, password) {
  authToken = 'Basic ' + btoa(username + ':' + password);
  axiosClient.defaults.headers.common['Authorization'] = authToken;
  localStorage.setItem('auth', authToken);
}

// Rimuove il token
export function clearAuth() {
  authToken = null;
  delete axiosClient.defaults.headers.common['Authorization'];
  localStorage.removeItem('auth');
}

// Carica token dal localStorage all'avvio (se presente)
export function loadAuthFromStorage() {
  const token = localStorage.getItem('auth');
  if (token) {
    authToken = token;
    axiosClient.defaults.headers.common['Authorization'] = token;
  }
}

// Chiamata automatica al caricamento del modulo
loadAuthFromStorage();

// Optional: interceptor per refresh o logging errori (non richiesto ma utile)
// axiosClient.interceptors.response.use(
//   response => response,
//   error => {
//     if (error.response && error.response.status === 401) {
//       // Eventuale log out automatico o redirect login
//       clearAuth();
//       // window.location.href = '/login'; // se vuoi fare redirect automatico
//     }
//     return Promise.reject(error);
//   }
// );

export default axiosClient;
